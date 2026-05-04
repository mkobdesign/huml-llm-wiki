---
type: signal
tags: [activity, steps, recovery-engagement, biometric, routine]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "SAMHSA / HHS / NIDA guidelines"]
last-updated: 2025-01-27
---

# Physical Activity

## Summary
Physical activity (steps, active minutes, movement patterns) is a recovery-engagement and routine-stability signal in huml's monitoring stack. Unlike HRV or sleep regularity, the evidence base for activity in SUD is more guideline-driven (SAMHSA, HHS, NIDA recommend exercise as a treatment adjunct) than RCT-driven. Its primary value is contextual: as a behavioral-routine indicator, as a required filter for interpreting [heart rate](heart-rate), and as a daily-engagement metric patients can directly act on.

## Details

### What activity captures
- Daily routine stability (similar logic to [sleep regularity](sleep-quality-regularity))
- Recovery engagement (a patient becoming sedentary may signal disengagement, depression, or use)
- Required context for interpreting HR elevation (exercise vs. anxiety)
- A patient-actionable metric that doesn't require physiology literacy

### Evidence framing
- SAMHSA, HHS, and NIDA endorse exercise as an adjunct in SUD treatment.
- Meta-analyses support exercise as supportive therapy across substance categories.
- Activity is included as a corroborating signal, not a primary detection signal.

## Clinical Significance in Recovery
- **Routine collapse:** Sudden drop in daily steps is consistent with depressive episodes, withdrawal, or active use.
- **Engagement marker:** For [recovery coaches](../entities/recovery-coach), activity is a low-friction conversation starter ("I noticed you weren't moving as much this week").
- **HR context:** Mandatory filter for HR elevation interpretation — without activity context, HR alerts are uninterpretable.

## Baseline & Anomaly Detection Notes
- Establish personal baseline; absolute thresholds ("10,000 steps") are clinically meaningless.
- Look for sustained deviations (3+ days) rather than single-day dips.
- Cross-reference with sleep timing: a patient sleeping irregularly *and* moving less is a stronger signal than either alone.

## huml Relevance
Activity should be positioned as a **corroborating signal** in clinician-facing UI — never as a primary alert driver. For the patient-facing daily wellness report, however, activity is a strong choice for the headline metric: it's interpretable, directly actionable, and culturally normalized via consumer fitness apps. This is the signal where huml inherits patient mental models from Fitbit/Apple Health for free.

## Related Pages
- [Heart Rate](heart-rate) — requires activity as interpretation context
- [Sleep Quality & Regularity](sleep-quality-regularity) — pairs as routine-stability signal
- [Recovery Coach](../entities/recovery-coach) — uses activity as outreach hook
