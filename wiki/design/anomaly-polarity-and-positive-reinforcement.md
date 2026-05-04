---
type: design-insight
tags: [anomaly, ux, alerts, positive-reinforcement, therapeutic-design, hrv, sleep, alert-fatigue]
sources: ["Call with Emotion (Jason / Emotion Wellness), Mar 5 2025"]
last-updated: 2025-03-05
---

# Anomaly Polarity & Positive Reinforcement Loop

## Summary
Huml's current anomaly notification system treats any deviation from baseline as alarming — language is dire, framing is one-sided, and operators learn to ignore alerts within weeks. Both Jason (Emotion Wellness) and Will (Huml exec, on the same call) converged on a two-part design fix: (1) **classify anomalies as positive vs. negative** at the algorithm level, and (2) for positive anomalies, trigger a structured **therapeutic celebration loop** — bring the patient in, show them the trend, ask what they did differently, reinforce the behavior.

This solves three problems at once: alert fatigue, the [surveillance-vs-support framing](./surveillance-vs-support-framing) problem, and the missing therapeutic feedback loop that makes the wearable feel like a coach rather than a monitor.

## Details

### The current failure mode
- Jason: *"I get these notifications and it makes it seem like the patient's in dire [need]... it's a warning that comes through... I ignore them now."*
- HRV anomalies in particular are ambiguous: an out-of-baseline HRV could mean acute stress/craving (negative) **or** improved recovery and rest (positive). Today the system can't tell the operator which.
- Result: every anomaly reads as an emergency → operator habituates → operator ignores → real signals get lost. See [Alert Fatigue](./alert-fatigue).

### The two-part fix

**Part 1 — Polarity classification.**
Every anomaly should be tagged at detection time with a polarity label:
- 🟢 **Positive** — deviation in a healthy direction (HRV up, sleep regularity up, resting HR down toward baseline, recovery trend).
- 🔴 **Negative** — deviation in a concerning direction (HRV crash, sleep fragmentation, sustained HR elevation, SpO₂ desaturation).
- 🟡 **Ambiguous / hardware** — needs context (e.g., the 3,770-minute sleep reading from the Emotion call — a ring artifact, not a clinical signal).

UI/email language must adapt. Negative → "Reach Out" tier (see [Tiered Escalation Pathways](./tiered-escalation-pathways)). Positive → celebration prompt. Ambiguous → quiet flag for engineering, no clinical alert.

**Part 2 — Positive-anomaly celebration loop.**
When a positive anomaly fires:
1. Notification frames it as a win, not an alarm: *"Hannah's recovery trend has improved this week — consider a check-in."*
2. Pre-built one-click action: *"Schedule reinforcement check-in."* This adds an item to the case manager or therapist's day.
3. In-session view shows the patient their own trend (graph) and a templated coaching prompt: *"What did you do differently this week?"*
4. The patient's response can be tagged (sauna, sleep schedule, group attendance, sponsor call) — building a per-patient evidence base of what works.

### Why this matters therapeutically
Jason: *"We know research-wise that greatly improves their treatment process and outcome."* Reinforcement of progress is core to behavioral activation, motivational interviewing, and contingency-management approaches in SUD treatment. The wearable becomes a **mirror that reflects success** rather than only a tripwire that catches failure.

This also reframes the watch in the patient's mind: *"the ring caught me getting better"* vs. *"the ring is watching me fail."* Direct counter to the [Surveillance vs. Support Framing](./surveillance-vs-support-framing) problem.

### Implementation notes
- Polarity classification can be heuristic-first (signed delta from rolling baseline + signal-specific direction-of-good rules) before any ML.
- Avoid false positives: a single good night's sleep is not a celebration trigger; a 7-day sustained shift is. Tune thresholds asymmetrically — bias toward fewer, higher-confidence positive alerts.
- Tie into [PHQ-9 & GAD-7 assessments](../concepts/phq9-gad7-assessments): combined biometric + self-report movement is a stronger positive signal than biometric alone (and addresses Jason's separate ask about gating self-harm alerts on combined signals).
- Connect to the [Hummel Score](../product/hummel-score) and [Recovery Stability Index](../product/recovery-stability-index) — composite scores already encode polarity; surface that polarity in the anomaly stream.

## huml Relevance
This is a small algorithmic + UX change with outsized clinical and trust impact. It:
- Cuts alert fatigue and re-earns the operator's attention for negative anomalies that matter.
- Creates a therapeutic surface (celebration loop) that **operators want to staff** because it's a positive interaction, not a crisis call.
- Generates structured evidence of what behaviors correlate with patient improvement — feeding back into the [AMA Prediction](../product/ama-prediction) and [Recovery Stability Index](../product/recovery-stability-index) models over time.
- Strengthens patient retention on the device — positive feedback drives compliance more reliably than threat-of-monitoring framing.

## Related Pages
- [Alert Fatigue](./alert-fatigue) — the failure mode this design directly addresses
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — the surface to update
- [Surveillance vs. Support Framing](./surveillance-vs-support-framing) — the framing this counters
- [Tiered Escalation Pathways](./tiered-escalation-pathways) — negative-side polarity feeds into Watch/Reach-Out/Crisis tiers
- [Heart Rate Variability](../signals/heart-rate-variability) — the canonical ambiguous signal
- [Sleep Quality & Regularity](../signals/sleep-quality-regularity) — also direction-ambiguous without polarity tagging
- [Hummel Score](../product/hummel-score) and [Recovery Stability Index](../product/recovery-stability-index) — composite scores that already encode polarity
- [Emotion Wellness Training Call](../research/emotion-wellness-training-call-2025-03) — primary source for this insight
