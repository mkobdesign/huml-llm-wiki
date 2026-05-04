---
type: signal
tags: [voice, biomarker, mood, depression, anxiety, canary-speech, evidence-base]
sources: ["Tracy interview (Apr 2025)", "Huml Health Clinical Evidence Brief (internal, 2025)", "Canary Speech FICC 2024", "Canary Speech White 2025", "Srimadhavan et al. 2024 (10.1007/s41347-024-00454-2)", "Mundt et al. 2012 (PMC3409931)"]
last-updated: 2025-01-27
---

# Voice Biomarkers

## Summary
Voice biomarkers are huml's mood/affect signal, derived from on-watch [voice check-ins](../product/voice-check-in) and powered by **Canary Speech** under an exclusive behavioral-health partnership. The technology analyzes acoustic features (prosody, jitter, shimmer, speaking rate, energy) to estimate states associated with anxiety and depression. Canary Speech has a 9-year published validation library; the most recent FICC 2024 study reports **sensitivity 0.61, specificity 0.70** when benchmarked against GAD-7 and PHQ-8.

Voice biomarkers are the most differentiated capability in huml's stack — no other behavioral-health monitoring platform has access to Canary Speech in this category. However, primary research with Tracy at Alter (Apr 2025) revealed real-world false-positive issues that hurt clinician trust. The clinical evidence base is strong; the deployment UX is the gap.

## Details

### Evidence base
- **Canary Speech FICC 2024:** Vocal biomarker validation against GAD-7/PHQ-8. Multiple ML architectures tested. **Sensitivity 0.61, specificity 0.70** for anxiety-correlated voice patterns.
- **Canary Speech White 2025:** Updated validation with refined architecture and broader cohort.
- **Srimadhavan et al. (2024, Springer):** Systematic review of ML-based voice biomarkers for depression — validates clinical utility of passive voice monitoring.
- **Mundt et al. (2012, PMC3409931):** Vocal acoustic features track depression severity *and* treatment response longitudinally — supports voice as a treatment-monitoring signal, not just screening.

### What voice captures
- Affect/mood state (depression, anxiety correlates)
- Treatment response over time (longitudinal)
- Cross-validates with [PHQ-9 / GAD-7](../concepts/phq9-gad7-assessments) — clinician-anchored baseline + passive trend

### Real-world issues (Tracy, Alter, Apr 2025)
- First-run latency on watch hurts demos (see [Voice Check-in](../product/voice-check-in))
- False-positive flags erode clinician trust (see [Alert Fatigue](../design/alert-fatigue))
- Voice flag without context = noise; flag *with* HRV+sleep convergence = signal

## Clinical Significance in Recovery
- **Affect tracking between touchpoints:** clinicians see PHQ-9/GAD-7 only at scheduled visits; voice provides continuous between-visit trend.
- **Cross-validation:** Canary's benchmarking against PHQ-8/GAD-7 means a voice-flag + assessment-score convergence is a defensible clinical signal.
- **Treatment response:** Mundt 2012 supports voice tracking *response to therapy*, not just identifying baseline depression.

## Baseline & Anomaly Detection Notes
- Personalize per patient — voice features are highly idiosyncratic.
- Sensitivity 0.61 / specificity 0.70 means voice **alone** is too noisy for direct alerting; it must be co-weighted with HRV, sleep, and self-report.
- Best framed to clinicians as a *trend* signal, not an *event* signal — "voice affect trending negative over 7 days" beats "voice flagged today."

## huml Relevance
Voice is huml's most defensible commercial moat (exclusive Canary partnership) but also its most fragile UX surface. The clinical evidence supports use as a longitudinal/trend signal; the [current per-anomaly alerting](../product/anomaly-email-alerts) misuses it as an event signal, generating the false positives Tracy described. Redesign opportunity: surface voice only when *converging* with HRV/sleep deviations — never as a standalone alert. Cross-link to [PHQ-9/GAD-7](../concepts/phq9-gad7-assessments) so clinicians see voice trends anchored to validated assessment baselines.

## Related Pages
- [Voice Check-in](../product/voice-check-in) — capture surface
- [Canary Speech](../analogous/canary-speech) — partner / technology provider
- [PHQ-9 & GAD-7 Assessments](../concepts/phq9-gad7-assessments) — clinician-anchored cross-validation
- [Alert Fatigue](../design/alert-fatigue) — false positives erode voice-signal trust
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — voice belongs in trend tier, not event tier
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary research on voice trust issues
