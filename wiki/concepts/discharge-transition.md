---
type: clinical-concept
tags: [discharge, transition-of-care, residential, alumni, relapse-risk]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Discharge Transition

## Summary
The transition from residential SUD care back into the community is clinically the highest-risk window for relapse and the most important handoff in Huml's product scope. At Alter, the last ~72 hours before discharge follow a ritualized pattern: medication refills, final therapist meeting, a "rock out group" of affirmations from peers and staff, and a staff-signed card. After discharge, contact narrows to an alumni coordinator running monthly group therapy sessions; the facility only hears from the client again if they call back for re-admission.

This is the bridge Huml's patient mobile app is meant to span — from continuous residential monitoring to patient-owned longitudinal tracking with voluntary facility visibility.

## Details

### The 72-hour window at Alter
- Medication refills arranged.
- Final therapy session.
- "Rock out group" — a warm send-off with affirmations from staff and peers.
- Staff-signed card as a keepsake.
- Intent is to discharge on a warm emotional note.

### What's absent (a design gap)
- **No structured biometric baseline handoff.** The residential baseline built up over a client's stay does not travel with them in any user-facing way.
- **No pre-discharge anomaly review.** Tracy notes there often aren't reliable precursors — "clients who are absolutely fine, and then all of a sudden they're trying to jump out of a window." That makes longitudinal data during and after discharge *more* valuable, not less, as a safety net.
- **No proactive post-discharge check-in loop.** The facility doesn't reach out; the client reaches back in if they're in trouble.
- **Family involvement is inconsistent.** Family is sometimes invited to a pre-discharge session depending on location; there is no standardized family-facing handoff.

### Why this matters for Huml
- The clinical literature is consistent that the early post-discharge window is peak relapse risk.
- Huml has already built a personalized baseline during residential stay — throwing that away at discharge is a product-design choice, not a necessity.
- A patient-owned continuity (mobile app + retained watch, patient-controlled sharing) preserves the baseline for both the patient's self-awareness and — with patient consent — for any alumni support they opt into.
- But see [post-discharge data ethics](../design/post-discharge-data-ethics): the mechanism must be patient-initiated, not facility-initiated.

### Open questions for the clinician meeting
- What signals, if any, in the final residential days currently inform discharge readiness?
- Would clinicians want a "baseline handoff report" the client takes with them?
- How should utilization review potentially use Huml data to justify length-of-stay decisions? (Tracy deferred this to the clinicians.)
- What does the alumni coordinator's monthly group session currently rely on, and could patient-shared summaries add value there?

## huml Relevance
The discharge transition is the seam between Huml's two products — the facility dashboard and the patient mobile app. Getting the seam right (consent, baseline continuity, patient ownership, optional facility visibility) is what makes the two products one coherent care journey instead of two disconnected tools.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — governing constraint
- [Kipu Integration](../product/kipu-integration) — where pre-discharge handoff artifacts would originate
- [Voice Biomarkers](../signals/voice-biomarkers) — one signal worth continuing post-discharge with consent
