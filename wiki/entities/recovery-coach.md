---
type: user-role
tags: [recovery-coach, peer-support, lived-experience, dashboard-user, fqhc, post-discharge]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf"]
last-updated: 2026-04-01
---

# Recovery Coach (Peer Support Specialist)

## Summary
The recovery coach — sometimes titled peer support specialist, peer recovery coach, or certified peer specialist — is the primary human-in-the-loop in huml's April 2026 pitch and the named actor in the Community Clinic pilot. Coaches are typically people with lived recovery experience, certified through state-specific training (CPRS, CCAR, etc.), and reimbursable under Medicaid in most US states. They sit between clinical staff and the patient, doing relational, frequent, low-formality contact: outreach calls, meeting accompaniment, crisis triage, and accountability. Huml positions the coach as the consumer of the dashboard's caseload-prioritization output — "Recovery Coach Acts" is the rightmost stage of the pilot pipeline.

## Details

### Who they are
- **Lived experience is the credential.** Coaches usually have multiple years of personal recovery before certification. This is a different epistemic stance from a clinician — they speak from inside the experience, not from outside it.
- **Lower paid than clinicians**, often $18-30/hr, sometimes hourly contractors. Caseloads of 20-60 patients are typical; high turnover.
- **State-certified, scope-limited**: cannot diagnose, cannot prescribe, cannot independently bill for psychotherapy. Can bill for peer-support codes (e.g., H0038) under supervision.

### What they do day-to-day
- **Outreach calls and texts** — the primary modality. Frequency varies from daily early in recovery to weekly later.
- **In-person accompaniment** to meetings, court dates, MAT appointments, housing intake.
- **Crisis triage**: when a patient is in distress, the coach is often the first call before clinical escalation.
- **Documentation**: logging contacts in the EHR for billing and case continuity.
- **Meeting attendance verification** — a recurring accountability ritual. Geofencing in huml's deck explicitly supports this.

### What they need from huml
From the pilot deck and inferences:
- **Caseload prioritization**: who needs a call today, ranked. Not patient-by-patient browsing.
- **Conversation-starters**: not just "sleep anomaly," but enough context to open the call. ("Hey, I noticed you've been up late the last few nights — what's going on?") See [Clinician Pre-Contact Primer](../design/clinician-pre-visit-primer).
- **Compliance signals**: is the patient wearing the watch? Did they show up at their NA meeting? Are they at home / at work / somewhere unexpected?
- **Light documentation flow**: every contact must be loggable in <60 seconds and exportable to the EHR for billing.
- **Mobile-first dashboard**: coaches are rarely at desks. The dashboard must work on a phone.

### What they don't need
- Clinical-grade detail on individual HR/HRV waveforms.
- Differential diagnosis support.
- Diagnostic coding decisions (these flow from the supervising clinician).

### Where this role fits in huml's user stack
- **Residential context (prior huml deployments)**: [Residential Care Staff](residential-care-staff) handle device ops; clinicians own the clinical data. Coaches may or may not be in the picture.
- **FQHC / post-discharge context (April 2026 pitch)**: the coach is the daily user; the clinician is the oversight user; ops staff are absent or minimal.

## huml Relevance
Designing the coach dashboard is the central UX problem of the FQHC / post-discharge product line. Specific implications:
- **Reframe alerts around the coach's action verbs**: "call," "check in," "escalate to clinician." See [Tiered Escalation Pathways](../design/tiered-escalation-pathways).
- **Context payload per alert** should be a one-screen primer — what's anomalous, what the patient's recent pattern looks like, what to ask. See [Clinician Pre-Contact Primer](../design/clinician-pre-visit-primer).
- **Lived-experience tone**: copy and language in the coach UI should not feel clinical. Coaches are not nurses.
- **Supervision and accountability are dashboard features**, not afterthoughts. The deck's mention of "supervisor accountability" implies a dashboard view for the coach's clinical supervisor showing contact frequency, response times, and outcomes.
- **Trust calibration**: coaches will not act on alerts they don't trust. False-positive-heavy signals (e.g., current [voice biomarkers](../signals/voice-biomarkers)) will be ignored or actively undermine the dashboard's credibility.

## Related Pages
- [Residential Care Staff (Ops Lead)](residential-care-staff) — the contrast role in huml's prior deployment
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — the operational setting this role lives in
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — the temporal window the coach is most active in
- [Clinician Pre-Contact Primer Pattern](../design/clinician-pre-visit-primer) — pattern that applies directly to coach outreach
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — how the coach hands off to clinicians
- [Alert Fatigue](../design/alert-fatigue) — failure mode if coach inbox is not designed carefully
- [Huml × Community Clinic Pitch (Apr 2026)](../research/huml-community-clinic-pitch-2026-04) — source where this role is centered
