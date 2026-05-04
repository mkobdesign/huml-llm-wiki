---
type: design-insight
tags: [ai, clinician-ux, pre-visit, summarization, talkspace, smart-notes]
sources: ["Talkspace Insights tool", "Talkspace Smart Notes", "Canaccord Genuity Initiation, 3 April 2025"]
last-updated: 2025-04-03
---

# Clinician Pre-Contact Primer Pattern

## Summary
Talkspace's **Insights** tool generates a pre-session primer for therapists from prior patient interactions, surfacing critical clinical context just-in-time before each appointment. Combined with **Smart Notes** (post-session AI summarization), Talkspace claims clinicians save 3–4 hours per week of documentation and prep work. This pattern is directly transplantable to huml's care-team workflow: before a recovery coach reaches out to a flagged patient, they should see a one-screen summary that makes the contact effective without requiring 20 minutes of dashboard archaeology.

## Details

### Why This Matters Specifically for huml
huml's care-team users (recovery coaches, residential-care staff like [Tracy](../research/tracy-alter-interview-2025-04)) are not full-time clinicians staring at the platform all day. They are rotating staff with caseloads of 10–40 patients. When a flag fires, the time between "see the alert" and "make the call" is where the platform either delivers or fails. A Talkspace-style primer collapses that gap.

### Recommended Primer Contents (one screen)
1. **Patient identity + photo** (recognition is faster than reading)
2. **Current tier and what triggered it** (which signals, when, magnitude vs. baseline)
3. **Trajectory snippet**: 7-day biometric arc, voice biomarker tone trend, sleep/wear compliance
4. **Last meaningful touchpoint**: when the patient last engaged, with whom, what was said
5. **Notable history flags**: prior relapse signals, known triggers, current stage of recovery
6. **Suggested opener**: a non-prescriptive prompt the coach can use or ignore ("Last call you mentioned a job interview — how did it go?")
7. **Escalation off-ramp**: one-click route to clinician if the contact reveals higher acuity

### What NOT to Put on the Primer
- Raw biometric tables (use sparklines, not numbers)
- AI-generated diagnoses or risk scores (Talkspace explicitly excludes AI from direct care decisions)
- Marketing-style outcome stats (irrelevant in the moment)

### Generation Timing
The primer should be generated **on-demand** when a coach opens a patient's flag, not pre-cached. This ensures freshness (last 5 minutes of data), avoids stale summaries, and ties LLM cost to actual usage.

### Privacy / Consent Boundary
The primer is generated *for* the coach, but the patient should have visibility into what's surfaced about them (transparency principle from [Post-Discharge Data Ethics](./post-discharge-data-ethics)). A patient-facing "what your care team sees" view is the right design correlate.

## huml Relevance
This is one of the highest-leverage product investments huml can make. The combination of:
- Mostly non-clinician end users (recovery coaches, residential staff)
- Multi-signal data that's hard to read raw
- Time-pressured outreach moments
- Existing alert-fatigue problem

...means a well-designed pre-contact primer is the difference between huml signals being acted on or ignored. It also creates a defensible UX moat: the AI layer that translates raw biometrics into a one-screen "what to do right now" output is the actual product, not the watch.

## Related Pages
- [Talkspace](../analogous/talkspace) — Insights tool precedent
- [Tiered Escalation Pathways](./tiered-escalation-pathways) — what the primer routes to
- [Alert Fatigue](./alert-fatigue) — problem this addresses
- [Voice Biomarkers](../signals/voice-biomarkers) — input signal
- [Residential Care Staff](../entities/residential-care-staff) — primary user
- [Post-Discharge Data Ethics](./post-discharge-data-ethics) — consent considerations
