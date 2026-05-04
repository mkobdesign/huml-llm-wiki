---
type: product-surface
tags: [hummel-score, gamification, composite, engagement, wellness]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "All Team Weekly Apr 27, 2026"]
last-updated: 2026-05-02
---

# Hummel Score

## Summary
The Hummel score is huml's composite wellness metric — combining biometric trends (sleep, HRV, HR, activity, temperature, SpO2), voice biomarker output, and self-reported assessment scores (PHQ-9, GAD-7) into a single number that tracks the client's overall recovery state. It functions as both a clinical signal and a gamification anchor: the more consistently a client wears the watch, completes assessments, and engages with the app, the higher their score climbs.

The score is also the unit of family-facing accountability and the fuel for incentive structures (DoorDash credits, family approval, pre-committed rewards). Internally, the team is debating whether the public-facing score should be split from the internal biometric score to avoid baking subjective interpretation into a clinical signal.

## Details

### Composition (current understanding)
- Sleep score (REM, deep sleep, consistency, regularity index)
- Heart rate variability trend
- Resting heart rate band
- Step count vs. baseline
- Voice biomarker mood/stress/anxiety output
- PHQ-9 / GAD-7 scores
- Engagement multipliers: watch wear-time %, assessment completion, check-in frequency

### Internal debate (Birds of a Feather, Rachel/Mike Caston)
A tension exists about whether the Hummel score should be:
- **One unified composite** (current) — easy to communicate, gamifiable, but bakes huml's interpretation into the number
- **A pure biometric score + a separate engagement score** — cleaner clinically, but harder to gamify and harder for families to read

Rachel's lean: the *biometric* component should not be the same as the *Hummel* score, because Hummel includes assessments and engagement. "Sleep score connected to biometric" is one example of cleaner, more atomic scoring.

### UI placement issue surfaced
Mike Caston noted the biometric score that correlates with assessments is currently *buried* in the UI. Surfacing this prominently — and showing it stacked against PHQ-9/GAD-7 scores over time — is a near-term design priority.

### Engagement loop (planned)
Higher Hummel score → unlocks family-defined rewards → reinforces watch-wearing and assessment-taking → produces more data → more accurate score. This is the [intervention leverage model](../design/intervention-leverage-model) operationalized.

### Key design constraints
- Must not feel like Aura's "Optimal/Good/Pay Attention" fluff — addicts smell BS instantly
- Must not feel like Garmin's coach-yelling style — shame is contraindicated
- Should support trend storytelling — "you're up 12 from last week" beats raw value
- Should be interpretable by family without clinical training

## huml Relevance
- Anchors the [Huml Connect](huml-connect) experience
- Drives the gamification loop and family incentive structures
- Is the most-requested feature for client-facing visibility (Tracy at Alter, multiple Lumina sites)
- Will likely become huml's signature consumer-facing brand element (the "Apple Health Score" of recovery)

## Related Pages
- [Huml Connect](huml-connect) — primary surface
- [Voice Biomarkers](../signals/voice-biomarkers) — input signal
- [PHQ-9 & GAD-7 Validated Assessments](../concepts/phq9-gad7-assessments) — input signal
- [Intervention Leverage Model](../design/intervention-leverage-model) — gamification philosophy
- [Aura](../analogous/oura-ring) — UI tone counter-example
- [Whoop](../analogous/whoop) — composite-score-done-well analog
