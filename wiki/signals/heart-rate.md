---
type: signal
tags: [heart-rate, panic, anxiety, biometric, comorbidity]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "Panic disorder & SUD comorbidity (PMC6777324)", "Wearable HR for anxiety/panic states (PMC9305757)"]
last-updated: 2025-01-27
---

# Heart Rate (HR)

## Summary
Resting and continuous heart rate is derived from the same PPG signal as [HRV](heart-rate-variability), but indexes a different clinical phenomenon: acute autonomic arousal. Continuous HR data surfaces episodes of tachycardia for clinician review — most clinically relevant in SUD because **panic disorder co-occurs with SUD at 28–40%**, dramatically higher than the general population. Acute anxiety states produce characteristic HR elevation, making continuous HR a clinically meaningful data stream when interpreted alongside the patient's history and presentation.

Where HRV is the chronic/trend signal, HR elevation is the acute/event signal. Both come from the same wrist-worn PPG and complement each other in huml's monitoring stack.

## Details

### Evidence
- **Panic-SUD comorbidity (PMC6777324, 2019):** 28–40% of SUD patients meet panic disorder criteria — multiple times higher than general population (~3%). This is the clinical justification for prioritizing HR-event detection in SUD.
- **Wearable HR for anxiety/panic states (PMC9305757, 2022):** Consumer wearables reliably capture HR elevation tied to acute anxiety; elevated HR episodes correlate with self-reported anxiety events.

### What HR captures that HRV does not
- Acute panic attack episodes (sudden tachycardia)
- Stimulant use signatures (sustained tachycardia)
- Withdrawal-related sympathetic surge (alcohol, benzodiazepines, opioids)
- Exercise/activity context (must be filtered against [physical activity](physical-activity))

## Clinical Significance in Recovery
- **Panic episodes:** Given the 28–40% comorbidity, HR-elevation alerts are a high-yield signal for SUD populations specifically. Clinician outreach during/after a panic event is a meaningful intervention point.
- **Stimulant use detection:** Sustained unexplained tachycardia (especially overnight) is a candidate signal for cocaine/methamphetamine use.
- **Withdrawal monitoring:** In MAT and detox contexts, HR elevation patterns track autonomic withdrawal severity.

## Baseline & Anomaly Detection Notes
- Resting HR varies widely; personal baseline is essential.
- Must be co-interpreted with [physical activity](physical-activity) — exercise-driven HR is not a clinical signal.
- Nocturnal resting HR is the cleanest signal for trend monitoring; daytime HR requires activity-context filtering.
- Episode detection (sudden tachycardia at rest) is more clinically actionable than trend deviation alone.

## huml Relevance
HR is the "acute event" complement to HRV's trend signal. Particularly important for huml's positioning because the **28–40% panic-SUD comorbidity** is a defensible clinical rationale for surfacing HR events to clinicians — it counters any "HR is just a fitness metric" objection. Should be tightly coupled with HRV in clinician-facing displays: HRV trend + HR event = autonomic story.

## Related Pages
- [Heart Rate Variability](heart-rate-variability) — sister signal from same PPG; trend vs. event
- [Physical Activity](physical-activity) — required context to filter exercise-driven HR
- [Panic-SUD Comorbidity](../concepts/panic-sud-comorbidity) — clinical basis for HR alerting
- [Voice Biomarkers](voice-biomarkers) — complementary affect signal during HR-event review
