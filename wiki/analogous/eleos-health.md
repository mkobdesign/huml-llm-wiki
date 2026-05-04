---
type: analogous-product
tags: [voice-analysis, ambient-documentation, llm, workforce-automation, behavioral-health-it]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# Eleos Health

## Summary
Eleos Health (founded 2020, Boston) builds behavioral-health-specific large language models that turn therapy-session conversations into automated clinical documentation, intake notes, and clinical insights. Raised $40M Series B in late 2023. Notable for the William Blair report's call-out: alongside **Ellipsis Health**, Eleos has shown promise in **detecting depression, anxiety, and stress levels by analyzing semantic aspects of speech** during sessions, then surfacing real-time feedback to clinicians.

## Details
- Buyer: behavioral-health agencies and CCBHCs that want to reduce documentation burden.
- Tech stack: BH-specific LLM (vs. generic Abridge / Ambience for general medicine).
- Real-time clinical insight surfacing: the LLM nudges the clinician during the session based on what the patient said.

## UX Patterns Observed
- Ambient capture, no clinician button-press — assumed always-on once a session starts.
- Real-time intervention recommendations as nudges, not autonomous decisions.
- Documentation completes itself; the clinician approves.

## What huml Could Borrow / Avoid
- **Borrow:** real-time clinician nudge UX based on continuous data — directly applicable to huml's clinician dashboard. When a patient's HRV/sleep/voice deviates mid-session or before a session, surface the nudge in the EHR rather than a separate alert. See [Clinician Pre-Visit Primer](../design/clinician-pre-visit-primer) for the related pattern.
- **Borrow:** the **voice-semantic depression/anxiety detection** thesis — this is the closest in-market analog to [Canary Speech](../analogous/canary-speech)'s and huml's [Voice Biomarkers](../signals/voice-biomarkers) play. Ellipsis Health is mentioned in the same breath. Pattern-match for investors.
- **Avoid:** session-only capture model. huml's edge is **between-session** continuous monitoring; Eleos and Ellipsis are session-bounded. This is a defensible differentiation.

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [Voice Biomarkers](../signals/voice-biomarkers) — same biomarker thesis class
- [Canary Speech](../analogous/canary-speech) — huml's exclusive voice partner
- [Clinician Pre-Contact Primer Pattern](../design/clinician-pre-visit-primer)
