---
type: design-insight
tags: [voice, ai, llm, conversation, post-discharge, engagement, biomarker]
sources: ["Robby interview (Apr 28, 2026)", "Internal interview: Rachel (Apr 14, 2026)"]
last-updated: 2026-05-02
---

# Voice-AI Companion Pattern

## Summary
The most consistent insight from CEO/founder conversations and from the consumer-wearable engagement-decay problem (Aura/Whoop/UltraHuman all see 60-day drop-off cliffs) is that **post-discharge stickiness requires a conversational, voice-first interface**, not a dashboard. Robby has been prototyping a personal "Jarvis" workflow using Open Claude / Hermes / Twilio voice + GPT-realtime + Claude/GPT-5 for deep work, and explicitly identifies this pattern as the right primary surface for [Huml Connect](../product/huml-connect).

A voice companion solves three problems simultaneously: (1) it gives the client a low-friction way to check in, (2) it captures voice biomarker signal as a side effect of natural conversation, and (3) it uses natural language to do assessments that feel like talking to a friend rather than filling out a form.

## Details

### The Robby Jarvis prototype
- Twilio number → voice call into the agent
- Open Claude / Hermes orchestration over Obsidian-based memory vault
- GPT-realtime for low-latency conversation (4o equivalent)
- Claude/GPT-5 for deep-work tasks (research, planning) — slight latency acceptable
- Linear integration for task creation from voice
- Used while walking, away from computer, hands-free

### Why this is the right pattern for SUD recovery
1. **Replaces dashboard fatigue** — 60-day drop-off is a UI problem; a voice friend you talk to has no equivalent decay
2. **Captures voice biomarker passively** — every call is a [voice biomarker](../signals/voice-biomarkers) sample without making the client feel monitored
3. **Conducts assessments naturally** — "how are you feeling today?" beats a 9-question form
4. **Available at the right moment** — 3am cravings, post-trigger anxiety; you can't open a dashboard but you can talk
5. **Models AA-sponsor relationship** — calling someone when you're struggling is already in the recovery cultural script
6. **Privacy gradient** — voice can be more private than a screen others might see

### Design implications
- **Conversational-first, dashboard-secondary** — flip the standard wearable-app architecture
- **Phone/text as primary surface** — many SUD clients (especially Medicaid populations, FQHC contexts) don't have smartphones; SMS + voice covers this
- **Latency-tier the model** — realtime voice for chat; slower deep models for daily report generation
- **Memory persistence** — the companion has to remember last week's struggles, not start fresh every call
- **Escalation routing** — companion detects crisis and routes to human (peer coach, crisis line)

### What it is NOT
- Not a therapist replacement — clinical judgment stays human
- Not a friend replacement — explicitly framed as a tool, not a relationship
- Not always-on listening — discrete calls/sessions, not passive surveillance

### The voice biomarker integration
[Canary Speech](../analogous/canary-speech) already provides huml's voice biomarker capability with 9-year validation. Integrating it under a conversational agent means every call generates biomarker data without scheduling a separate "voice check-in." This eliminates the [first-run latency problem](../product/voice-check-in) that hurts demos today.

### Risks
- **Hallucination clinical risk** — companion must not give clinical advice; must escalate
- **Over-reliance / parasocial** — design must encourage human relationships, not substitute for them
- **Data privacy** — voice transcripts are PHI; storage/transmission must meet HIPAA standards
- **Tone calibration** — too cheerful (Aura) or too judgmental (Garmin) both fail; needs the "peer coach" middle voice

## huml Relevance
- **Primary engagement surface for [Huml Connect](../product/huml-connect)** — the answer to "how do we beat the 60-day drop-off?"
- **Eliminates the [voice biomarker first-run latency](../product/voice-check-in) problem** by making biomarker capture a side effect of natural use
- **Differentiator vs. [Team Recovery / Kipu](../analogous/team-recovery)** — they have engagement, not voice
- **Differentiator vs. consumer wearables** — Aura/Whoop don't have a conversational layer; this is huml's lane
- **Aligns with FQHC / low-resource deployment** — voice-only access works on flip phones via Twilio

## Related Pages
- [Huml Connect](../product/huml-connect) — primary product surface
- [Voice Biomarkers](../signals/voice-biomarkers) — passive capture mechanism
- [Voice Check-in](../product/voice-check-in) — current friction this replaces
- [Canary Speech](../analogous/canary-speech) — biomarker engine
- [Hummel Score](../product/hummel-score) — companion can communicate score conversationally
- [Intervention Leverage Model](intervention-leverage-model) — companion can surface stakes at right moment
