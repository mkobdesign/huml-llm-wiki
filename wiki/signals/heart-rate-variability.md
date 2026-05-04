---
type: signal
tags: [hrv, autonomic, biometric, relapse-risk, craving, evidence-base]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "Eddie et al., JAMA Psychiatry 2025 (PMID 41032322)", "Fairbairn et al., Addiction Biology 2023 (10.1111/adb.13306)", "Hien et al., 2019 (PMC6511322)", "Penzlin et al., 2019 (PMC7454170)", "Gevonden et al., 2024 (10.1177/10783903221145142)", "Gorman et al., 2025 (PMC12367097)"]
last-updated: 2025-01-27
---

# Heart Rate Variability (HRV)

## Summary
Heart rate variability — the beat-to-beat variation in cardiac intervals — is the single most evidence-supported biometric signal for SUD recovery monitoring. Lower HRV reflects reduced parasympathetic tone and is consistently associated with higher craving, worse affect regulation, PTSD severity, and forward-looking alcohol use in real-world (in natura) settings. The 2025 JAMA Psychiatry RCT by Eddie et al. (n=115) is the strongest controlled evidence to date: HRV biofeedback delivered via a wearable patch produced a **64% reduction in alcohol and other drug (AOD) use days**.

For huml, HRV is the anchor signal: it is continuously trackable on Galaxy Watch PPG, validated against ECG for nocturnal measurement, and is both a state marker (acute craving/stress) and a trait marker (autonomic stability over weeks). Critically, HRV is *modifiable* — biofeedback training causally reduces craving, not just correlates with it.

## Details

### What HRV indexes
- Parasympathetic (vagal) tone and autonomic flexibility
- Stress reactivity and affect regulation capacity
- A real-time correlate of craving intensity

### Evidence at a glance
- **Eddie et al. (2025, JAMA Psychiatry, n=115 RCT):** Wearable HRV biofeedback → 64% reduction in AOD use days. Strongest SUD wearable RCT to date.
- **Fairbairn et al. (2023, Addiction Biology):** Lower real-world HRV predicted *subsequent* alcohol use in daily life — i.e., HRV deviation precedes use, not just accompanies it.
- **Hien et al. (2019):** Lower resting HRV → higher craving, negative affect, PTSD severity in SUD+PTSD populations.
- **Penzlin et al. (2019):** Training to *increase* HRV produced significant craving reductions — establishes causal, not just correlational, link.
- **Gevonden et al. (2024) narrative review:** Adults with SUD show reduced HRV vs. healthy controls across substance types.
- **Gorman et al. (2025):** Consumer wrist-worn PPG wearables validated against ECG for nocturnal HRV — supports Galaxy Watch as a clinically valid sensor.

## Clinical Significance in Recovery
- **State marker:** Acute HRV drops correlate with craving episodes and stress reactivity — actionable for outreach.
- **Trait marker:** Sustained low HRV signals poor autonomic regulation and higher relapse risk over weeks.
- **Predictive:** Fairbairn 2023 shows in-natura HRV is *prospectively* associated with alcohol use — HRV deviations can precede a use event, not merely follow it.
- **Modifiable:** HRV biofeedback is a candidate therapeutic mechanism, not just monitoring — opens product surface for intervention, not only detection.

## Baseline & Anomaly Detection Notes
- HRV must be personalized; absolute HRV varies enormously by age, fitness, and sex. Population thresholds are clinically meaningless.
- **Nocturnal HRV** (during sleep) is the cleanest measurement window — controls for posture, activity, and acute stressors. Gorman 2025 specifically validated nocturnal wrist-PPG HRV against ECG.
- Per the [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing), clinicians configure anomaly thresholds against a personalized baseline — huml surfaces deviations, clinicians interpret.
- Look for: rolling 7-day deviations from a 28-day personalized baseline; sustained drops over multiple nights are higher-signal than single-night dips.

## huml Relevance
HRV is huml's flagship biometric. The Eddie 2025 RCT is the headline citation for any commercial, clinical, or investor conversation: it is the strongest peer-reviewed evidence in the SUD-wearable category and validates the entire monitoring thesis. HRV is also durable across substance types (alcohol, opioids, stimulants), making it a universal signal across huml's deployment contexts. Combined with [sleep regularity](sleep-quality-regularity) and [voice biomarkers](voice-biomarkers), HRV anchors the multi-signal anomaly detection model.

## Related Pages
- [Heart Rate (HR)](heart-rate) — sister signal from same PPG stream, captures acute anxiety/panic episodes
- [Eddie 2025 — HRV Biofeedback RCT](../research/eddie-hrv-biofeedback-rct-2025) — headline RCT
- [Sleep Quality & Regularity](sleep-quality-regularity) — second-strongest evidence base; sleep variability OR 3.55 for relapse
- [Voice Biomarkers](voice-biomarkers) — complementary affect/mood signal
- [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing) — how clinicians configure HRV thresholds
- [Self-Report Insufficiency in Early Relapse](../concepts/self-report-insufficiency) — why passive HRV beats self-report
