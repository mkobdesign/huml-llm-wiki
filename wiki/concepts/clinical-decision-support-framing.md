---
type: clinical-concept
tags: [decision-support, regulatory, framing, clinician-trust, liability]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)"]
last-updated: 2025-01-27
---

# Clinical Decision Support Framing

## Summary
Huml Health is positioned, repeatedly and explicitly across all clinical materials, as a **clinical decision support platform** — it surfaces information for clinician review and care planning; it does not make clinical decisions. Clinicians configure anomaly thresholds for each signal based on their own clinical judgment. All flagged data is presented for review and interpreted in the context of the patient's history and presentation.

This framing is simultaneously a **regulatory/liability stance**, a **product design constraint**, and a **clinician-trust strategy**. It shapes nearly every UX decision in the huml platform: how alerts are worded, how thresholds are set, who has authority to act, and how AI-derived signals are presented.

## Details

### Three pillars of the framing

1. **Clinician-configured thresholds.** Anomaly thresholds for each signal are set by the clinician, not by huml's algorithm. This makes huml a tool clinicians wield, not an autonomous system that delivers verdicts. It also means huml's AI does not need to be "correct" in a population sense — it needs to be *transparent and configurable* to match each clinician's judgment.

2. **Information for review, not action.** Flagged signals are presented for clinician review. Huml does not initiate care actions; it surfaces patterns. Clinicians interpret them.

3. **Context-anchored interpretation.** Signals are always interpreted alongside patient history, presentation, and validated assessments ([PHQ-9 / GAD-7](phq9-gad7-assessments)). Biometric trends never stand alone — they are anchored to clinician-administered baselines.

### Why this framing matters

- **Regulatory posture:** Decision-support tools have a different (lighter) FDA pathway than autonomous diagnostic devices. Maintaining "information for clinician review" framing keeps huml in the SaMD decision-support category.
- **Liability:** Clinicians remain the medical decision-makers; huml is not practicing medicine.
- **Clinician trust:** Clinicians are far more receptive to a tool that *augments* their judgment than one that *replaces* it. This framing also lets huml absorb signal accuracy limitations (e.g., voice biomarker sensitivity 0.61) — the clinician compensates for the noise.
- **Product design:** Every alert, score, and dashboard element should be designed as "here is information; you decide," not "here is what you should do." Avoid prescriptive language.

## huml Relevance
This framing is the bedrock of huml's product language and should be enforced in every UI surface:

- ✅ "HRV deviation flagged for review" / ✅ "Sleep variability above threshold"
- ❌ "Patient is at high risk" / ❌ "Recommend outreach"
- ✅ Clinician-configurable thresholds, visible and editable
- ❌ Black-box risk scores with no explainability
- ✅ Always co-display biometric signals with PHQ-9/GAD-7 anchors and patient context
- ❌ Standalone biometric-only alerts with no clinical anchor

The framing also constrains how huml can talk about its [voice biomarkers](../signals/voice-biomarkers) and [tiered escalation pathways](../design/tiered-escalation-pathways) — both must remain framed as decision-support inputs, not autonomous risk classifiers.

Note tension with [Alert Fatigue](../design/alert-fatigue): the current per-anomaly alerting overwhelms clinicians, suggesting that "information for review" can become "noise for review" without careful tier-and-digest design. Decision-support framing is necessary but not sufficient — it must be paired with strong signal hygiene.

## Related Pages
- [PHQ-9 & GAD-7 Assessments](phq9-gad7-assessments) — the clinician-anchored baselines that biometric trends are interpreted against
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — operationalizes "information for review" into named tiers with SLAs
- [Alert Fatigue](../design/alert-fatigue) — the failure mode when decision-support framing is not paired with signal hygiene
- [Clinician Pre-Contact Primer Pattern](../design/clinician-pre-visit-primer) — a UI pattern that exemplifies the framing
- [Voice Biomarkers](../signals/voice-biomarkers) — signal whose deployment depends on this framing to absorb accuracy limits
