---
type: clinical-concept
tags: [phq-9, gad-7, assessment, depression, anxiety, screening, validated-instruments]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "Kroenke et al. 2001 (PMID 11556941)", "Spitzer et al. 2006 (PMID 16717171)", "Ansseau et al. 2019 (PMC6771594)"]
last-updated: 2025-01-27
---

# PHQ-9 & GAD-7 Validated Assessments

## Summary
The **PHQ-9 (Patient Health Questionnaire-9)** and **GAD-7 (Generalized Anxiety Disorder-7)** are gold-standard, clinician-administered self-report instruments for depression and anxiety screening. Both are widely deployed across behavioral health and integrated primary care. PHQ-9 has sensitivity 88% / specificity 88% for major depressive disorder; GAD-7 has sensitivity 89% / specificity 82% for GAD. Both are validated in SUD populations specifically (Ansseau et al., 2019).

In huml's platform, PHQ-9 and GAD-7 (and other clinician-selected instruments) play a critical role: they are the **clinician-anchored baseline** that biometric trends are interpreted against. Continuous biometric data shows trends *between* clinical touchpoints; validated assessments anchor those trends to a clinician-validated symptom picture *at* touchpoints. This pairing is the core of huml's [clinical decision support framing](clinical-decision-support-framing).

## Details

### PHQ-9
- 9 items, 0–27 scale
- Standard severity bands: 0–4 minimal, 5–9 mild, 10–14 moderate, 15–19 moderately severe, 20–27 severe
- Sensitivity 88% / specificity 88% for MDD
- Includes a suicidality screen item (item 9) — workflow implications for crisis escalation

### GAD-7
- 7 items, 0–21 scale
- Severity bands: 0–4 minimal, 5–9 mild, 10–14 moderate, 15–21 severe
- Sensitivity 89% / specificity 82%
- Routinely paired with PHQ-9 in integrated behavioral health

### In SUD populations
- Ansseau et al. (2019, PMC6771594): both instruments validated for use in SUD populations, where co-occurring depression and anxiety are highly prevalent.
- Routine administration supports integrated care planning in SUD treatment.

### Cross-validation with voice
- Canary Speech FICC 2024 benchmarked vocal biomarkers directly against PHQ-8 and GAD-7 — provides a published bridge between huml's [voice biomarkers](../signals/voice-biomarkers) and clinician-administered assessments.

## huml Relevance
PHQ-9 and GAD-7 are not just data points — they are the **clinician anchor** that gives biometric trends interpretive validity. Three product implications:

1. **Co-display.** Always show biometric trends alongside the most recent PHQ-9/GAD-7 scores. A voice-affect-trending-down signal *converging* with rising PHQ-9 is a high-confidence story; either alone is weaker.
2. **Schedule-aware.** Build the platform around the cadence at which the clinician is administering these assessments (often weekly or biweekly in SUD treatment). The biometric signal density between assessments is huml's value-add.
3. **Provider choice.** The brief explicitly notes the platform supports "PHQ-9, GAD-7 amongst others based on the choice of the provider." Don't hard-code two instruments — providers may use AUDIT, DAST, BAM, etc. The architecture should treat assessments as a configurable layer.

These instruments also reinforce huml's [clinical decision support framing](clinical-decision-support-framing) — they are clinician-administered, evidence-graded, and widely accepted, which means biometric trends inherit clinical legitimacy by being co-displayed with them.

## Related Pages
- [Clinical Decision Support Framing](clinical-decision-support-framing) — assessments are the clinician-anchored baseline this framing depends on
- [Voice Biomarkers](../signals/voice-biomarkers) — Canary FICC 2024 cross-validates voice against PHQ-8/GAD-7
- [Self-Report Insufficiency in Early Relapse](self-report-insufficiency) — important nuance: PHQ-9/GAD-7 are valid for *symptom* screening, but self-report of *substance use* itself is unreliable in early relapse. Both can be true.
