---
type: research-finding
tags: [huml-internal, pitch-deck, fqhc, peer-recovery, pilot, community-clinic, post-discharge, relapse-prediction]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf"]
last-updated: 2026-04-01
---

# Huml × Community Clinic — Health Catalyst Pilot Pitch (April 2026)

## Summary
Huml's April 2026 pitch deck to a Community Clinic (an FQHC), framed around the Health Catalyst pilot. The deck repositions huml from a residential-facility tool into a peer-and-tech-augmented **post-discharge** monitoring layer for community / FQHC settings. Core narrative: behavioral health is reactive (30/60/90-day check-ins), self-report fails, extended care works but is unaffordable — passive wearable monitoring + peer-delivered outreach closes the gap. The deck claims 280+ active users across 17+ partner facilities, $8.5M raised since 2021, and presents two clinician-narrated saves (Pathways Recovery Centers, Sunflower Recovery Center).

The pilot proposal: 10 patients, 6 months, Samsung Galaxy Watch (no smartphone needed), 30-min upload cadence, EHR-integrated coach dashboard, DoorDash gift cards as engagement incentive, recovery coach as the human in the loop.

## Methodology
Not a study — a sales/partnership deck. Evidence cited:
- **Internal traction**: 280+ active users, 17+ partner facilities, founded 2021, $8.5M raised.
- **Two anecdotal case studies** from partner facilities (Pathways, Sunflower) — see Key Finding.
- **External literature** (slide 9) cited as evidence base, no synthesis: Bharat et al. (big data + opioid crisis), Halliday et al. (HR as relapse marker in dilated cardiomyopathy withdrawal — note: not a SUD paper, transferred analogically), Brower & Perron (sleep disturbance as universal relapse risk factor), Gullapalli & Natarajan (on-body sensing of cocaine craving via cardiac/respiratory signals).

## Key Finding
**Statistical claims:**
- 85% of people in SUD treatment relapse.
- 90 days post-discharge is the highest-risk window.
- "No passive monitoring exists for behavioral health today" (positioning claim).

**Two case studies as proof of value:**
1. **Pathways Recovery Centers** — Young client, 4 prior treatment episodes, near-fatal overdose history, insisted he was fine. Huml showed ~1 hr/night sleep. The data forced a conversation that surfaced buried childhood trauma days before discharge; client now 6 months sober. Frames huml as a **truth-telling instrument against patient minimization**.
2. **Sunflower Recovery Center** — Day-of-discharge HR spike alert led staff to find the client mid-panic-attack; they extended his stay one day. Frames huml as a **discharge-readiness gate**.

**Pilot architecture (slide 6) as a 4-stage pipeline:**
1. Samsung Watch → HR, HRV, SpO2, sleep, steps, stress, voice biomarkers; 30-min uploads; smartphone processing.
2. Huml Insight Engine → personalized baseline modeling, anomaly detection & scoring, voice biomarker analysis, daily wellness scores, ICD-10 SUD mapping.
3. Coach Dashboard → anomaly alerts, daily wellness scores, device compliance tracking, geofencing alerts, EHR integration.
4. Recovery Coach Acts → targeted outreach calls, crisis-driven EHR sessions, early crisis intervention, meeting attendance verification, supervisor accountability.

**New capabilities surfaced in this deck (vs. earlier residential-facility framing):**
- **GPS + geofencing** as a first-class feature ("GPS tracking in and out of facilities," geofencing alerts on dashboard).
- **ICD-10 SUD mapping** in the Insight Engine — implies billing/coding readiness.
- **No-smartphone deployment** — watch operates standalone, important for low-resource FQHC populations.
- **DoorDash gift cards** as participation incentive — explicit acknowledgment of engagement friction.
- **Meeting attendance verification** via geofencing — peer/coach accountability tool.

**Partner / advisor logos shown:** Samsung, Amazon, Harvard University, Canary Speech (voice biomarker vendor), Optum, Sirqul, McLean (Harvard Medical School affiliate), CareFirst BCBS, Hygea Healthcare.

## Limitations
- Case studies are anecdotal, single-patient, narrated by partners — not controlled outcome data.
- The 85% relapse statistic is unattributed in the deck.
- Halliday et al. (cited slide 9) is a cardiomyopathy paper, not SUD — borrowed analogically.
- "Detects deterioration before crisis events" claim is not quantified (no sensitivity/specificity, no false-positive rate).
- Voice biomarkers are listed as a deployed capability but [internal research](tracy-alter-interview-2025-04) flags low trust / high false-positive rate in the field.
- No mention of clinician alert load — see [Alert Fatigue](../design/alert-fatigue) for the live-deployment reality this deck doesn't surface.

## huml Relevance
This deck is the **canonical external positioning artifact** as of Apr 2026. Several shifts from prior internal docs:
- **Audience shift**: residential SUD facilities → FQHCs / community clinics. The unit of value is now the *post-discharge tail*, not the *in-facility stay*. This makes [Discharge Transition](../concepts/discharge-transition) and [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) more central, not less.
- **Human-in-the-loop role shift**: the primary actor in the pitch is the **recovery coach / peer**, not the clinician. See [Recovery Coach](../entities/recovery-coach).
- **Deployment story hardening**: "onboarding takes two hours," HIPAA + BAA-ready, EMR via API. Useful for any UX that touches setup/handoff.
- **Surface implications for product**:
  - Coach dashboard needs **caseload prioritization** as a primary view (not patient-detail).
  - Geofencing + meeting attendance verification introduces a **surveillance/coercion tension** that needs design treatment — see Post-Discharge Data Ethics.
  - "Daily wellness score" is positioned as the patient-facing artifact (wellness score on phone, daily report on tablet) — implies design work on score interpretability.
- **The two case studies are reusable design probes**: both hinge on huml *contradicting* the patient's self-report. Reinforces [Self-Report Insufficiency](../concepts/self-report-insufficiency) as the core design premise.

## Related Pages
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — the new buyer/deployment environment this deck targets
- [Recovery Coach](../entities/recovery-coach) — the human-in-the-loop the pilot centers on
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — the temporal frame the deck builds value around
- [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning) — design insight derived from this deck
- [Discharge Transition](../concepts/discharge-transition) — handoff out of residential, where the pilot picks up
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — geofencing + GPS sharpen this tension
- [Voice Biomarkers](../signals/voice-biomarkers) — listed as deployed, contrast with field reality
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — the coach dashboard alert layer this deck pitches
- [Kipu Integration](../product/kipu-integration) — "EMR integration via API" generalizes from Kipu to other EHRs
- [US Mental Health & SUD Market Context (2025)](sud-mental-health-market-2025) — backs the affordability / clinician shortage framing
