---
type: clinical-concept
tags: [panic, anxiety, comorbidity, sud, prevalence]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "PMC6777324 (2019)", "PMC9305757 (2022)"]
last-updated: 2025-01-27
---

# Panic-SUD Comorbidity

## Summary
Panic disorder co-occurs with substance use disorder at rates of **28–40%**, dramatically higher than the ~3% general-population prevalence. Acute panic episodes produce characteristic tachycardia (HR elevation), making continuous [heart rate](../signals/heart-rate) monitoring a clinically meaningful data stream specifically in SUD populations. This statistic is the primary clinical justification for treating HR events as a first-class signal in huml — without it, HR alerting risks being dismissed as fitness-tracker noise.

## Details

### The numbers
- **General population panic disorder prevalence:** ~2–3%
- **SUD population panic disorder prevalence:** 28–40% (PMC6777324, 2019)
- **Order of magnitude:** ~10× higher

### Why the comorbidity is so high
- Self-medication: anxiety/panic patients use substances to manage symptoms
- Substance-induced anxiety: stimulants, withdrawal states, and chronic alcohol/benzodiazepine use directly produce panic-spectrum symptoms
- Shared neurobiology: HPA axis dysregulation, autonomic instability

### Wearable detection
- PMC9305757 (2022): consumer wearables reliably capture HR elevation associated with acute anxiety; elevated HR episodes correlate with self-reported anxiety events.
- This validates huml's PPG-based HR stream as clinically meaningful for capturing panic episodes in SUD patients.

### Clinical workflow implication
A panic episode is a high-yield outreach moment for a [recovery coach](../entities/recovery-coach) or clinician — the patient is in acute distress, distress drives use, and timely human contact is therapeutically meaningful. Continuous HR monitoring makes this contact possible *during or immediately after* the episode, not days later at the next scheduled session.

## huml Relevance
This comorbidity statistic is the **"why HR matters in SUD specifically"** argument that converts heart rate from a generic fitness signal into a clinically defensible SUD monitoring signal. Use it whenever a clinician or buyer asks "why do I need wearable HR data — I can see HR at the visit?"

Product implication: HR-event detection should be tuned aggressively in SUD populations *because* the prior probability of clinically meaningful events (panic) is so much higher than in general populations. Pair HR events with [voice biomarkers](../signals/voice-biomarkers) (affect at the moment) and prompt a [voice check-in](../product/voice-check-in) in the hours after a major HR-event to capture the post-event affect signature.

## Related Pages
- [Heart Rate](../signals/heart-rate) — primary signal supported by this comorbidity
- [Heart Rate Variability](../signals/heart-rate-variability) — chronic-trend complement to HR's acute-event role
- [Voice Biomarkers](../signals/voice-biomarkers) — affect signal that pairs with HR events
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — HR events likely belong in "Reach Out" tier with timely SLA
