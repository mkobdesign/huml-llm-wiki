---
type: research-finding
tags: [customer-call, treatment-center, dashboard-ux, assessments, anomalies, workflow, multi-site, scaling]
sources: ["Call with Emotion (Jason / Emotion Wellness) — Fireflies recording, Mar 5 2025", "https://app.fireflies.ai/view/Emotion-client-call-m4a::01JQS209Q0ZD732Y9Z9W4KR6FA"]
last-updated: 2025-03-05
---

# Emotion Wellness — Product Training & Consultation Call (Mar 5, 2025)

## Summary
Product training call between Jason (founder/operator at Emotion Wellness) and Nick + Will (Huml/Pretaa) walking through the dashboard. Jason runs one IOP/PHP facility (5 IOP groups + PHP, 6 days/wk, ~60–80 census, 90% attendance), is opening a second June 2025, and is launching an adjacent TRT/peptide private-practice line. He has used Pretaa since pre-Eliza-departure, is committed to the product ("Robby is amazing"), and self-identifies as a "tech idiot" who needs to take over the dashboard side personally. The call surfaced a dense set of concrete UX gaps and product requests, several of which echo existing customer pain points already in the wiki.

The dominant theme: **Jason is preparing for state inspection and Joint Commission audit**, so assessments — not biometrics — are his #1 priority right now. He wants to pause ring deployment until Huml's April hardware refresh, run assessments-only in March, then re-issue rings to a clean census. The biometric/anomaly side is secondary and currently untrusted (3,770-minute sleep readings, vague anomaly emails, no positive vs. negative distinction).

## Methodology
Single 57-minute customer training call. One operator (multi-role: founder, dashboard admin, clinical director). One PM (Nick) + one investor/exec (Will). Screen-share walkthrough of dashboard.preta.com with live discussion of feature gaps. Not a structured research interview — opportunistic feedback elicitation.

## Key Findings

### 1. Assessments are the buying job-to-be-done, not biometrics
- State inspections + Joint Commission require documented assessments on every patient. This is non-negotiable compliance, not nice-to-have.
- Jason's stack: PCL-5 monthly, PHQ-9 + GAD-7 weekly. (See [PHQ-9 & GAD-7](../concepts/phq9-gad7-assessments).)
- Adolescents are *not* on rings ("they'll chew on them and put them in their butt") but **still need assessments**. The assessment product must work standalone.
- Direct quote: *"the assessments are like a big point for me. And I would assume for any program you're going to work with."*
- **Implication**: Huml's narrative anchor for treatment-center sales should lead with assessment compliance + audit defense, with biometrics as the differentiator layered on top. See [B2B Treatment Center Sales](../design/b2b-treatment-center-sales) and [Objective Data for UR](../design/objective-data-for-ur).

### 2. Ring-less assessment mode is a hard requirement
- Jason explicitly asked to run assessments without rings during March transition (waiting for April hardware).
- He wants assessment continuity post-discharge (1+ year) on patients who don't keep the ring — separate assessment cadence than in-treatment.
- Action item: Nick to confirm ring-less assessment workflow with Robby.
- **Product implication**: assessments must be a first-class product surface decoupled from hardware presence. This also de-risks adolescent and TRT/peptide sister-program use cases.

### 3. Census view is the missing command center
- Jason: *"Is there a census list? If I'm looking at a screen and it's like 60 patients all have rings, 45 wore it, 15 are not... how am I going to know they're not wearing it?"*
- Today the only proxy is `last device sync time` on the Patient Management page — not a roll-up.
- Jason's goal: *"get in every morning and just have a look at my census"* — a daily-glance compliance dashboard.
- He projects to 100 centers; every workflow question is asked against that scale ("how am I gonna do that with 60 patients × 30 programs?").
- See [Customer Pain Points — Treatment Center](../design/customer-pain-points-treatment-center).

### 4. Level-of-care filtering & per-LOC assessment customization
- Jason runs PHP, IOP, OP, and (planned) Alumni. He needs to **filter and report by level of care**, not just in-census vs. discharged.
- Op patients "don't make me money" — he wants to focus monitoring on PHP+IOP and treat OP/Alumni as a separate, lighter cadence.
- He wants **different assessment batteries per LOC** (e.g., shorter post-discharge cadence) and the ability to customize per-group (e.g., a specific therapist's group).
- Tied to [Episode of Care](../concepts/episode-of-care) and [ASAM Levels of Care](../concepts/asam-levels-of-care).

### 5. Compliance audit report is a missing primitive
- Jason: *"Run an audit on your census... I got 60 patients, how many didn't do a GAD-7? How many didn't do [X]?"*
- Will's analogy (good design metaphor): **DocuSign-style completion tracking** — list of who's done/not done, one-click resend/nudge button per patient.
- Use case: case management team intervenes in real time on non-compliers.
- **Product implication**: a weekly compliance audit report + per-patient resend-nudge action is high-value, low-build.

### 6. Anomaly UX is broken in three ways
1. **Polarity unclear** — Jason can't tell if HRV anomaly is good (recovery, better sleep) or bad (stress, craving). He has been ignoring anomaly emails because the language reads as "dire emergency" when it isn't.
2. **Self-harm assessment alerts are over-triggered / over-worded** — fires at thresholds Jason considers non-dangerous; language is terrifying. He suggested combining biometric + assessment to gate the alert.
3. **No positive-anomaly feedback loop** — Will & Jason converged on this: positive anomalies should trigger a *celebration* / coaching moment with the client ("look at the progress you made"), which is therapeutically validated and would re-frame the ring as a positive cue, not surveillance.
- See [Alert Fatigue](../design/alert-fatigue), [Anomaly Email Alerts](../product/anomaly-email-alerts), [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing).
- Country Roads operates a 24/7 "Safe Team" inbox monitoring anomalies in real time — a labor-intensive escalation pattern Jason is unlikely to staff. Reinforces need for [Tiered Escalation Pathways](../design/tiered-escalation-pathways).

### 7. Hardware trust deficit
- Live example on call: a sleep anomaly showed 3,770 minutes (~63 hours) of sleep — obviously a ring malfunction.
- Will acknowledged: months of testing, settled on a specific ring, April rollout planned.
- Jason wants a clean re-launch: pause ring distribution, run assessments-only March, mass re-issue April. He's already done multiple relaunches and clients are fatigued ("you've asked me to do this six times").
- **Implication**: relaunch sequencing + change-management script is itself a deliverable. See [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction).

### 8. Geofence is dead to him
- Tried with one client, "almost lost my mind," considers the feature an OH-show. He explicitly does **not** want it pitched again. Reinforces that [Geolocation/GPS](../signals/geolocation-gps) needs to be reframed as group-attendance audit (see [Group Attendance Fraud Audit](../product/group-attendance-fraud-audit)) rather than personal-safety geofencing.

### 9. Stack pain & mass-communication gap
- Jason runs: Written EMR, Pretaa, Circle (HIPAA-non-compliant social platform — Skool/Mighty Networks-style), Tracking-metrics SMS tool, plus QR-code logging for sauna/cold-plunge sessions.
- Direct quote: *"there's nine fucking thousand things you have to have to have your ecosystem."*
- He has been pulling treatment-modality data manually to correlate biometrics with sauna/plunge use — wants Huml to natively support this. This is a small-but-real signal that **modality/event tagging** has value.
- Mass-communication-to-clients was raised as a gap ("I would love to use it as a mass communication device too"). Possible [Huml Connect](../product/huml-connect) wedge.

### 10. Post-discharge / alumni continuity is a paid pain point
- Jason will pay for the ring while a client is in PHP/IOP (~4 months avg). At OP transition he wants a structured opt-in: keep ring (client pays) or return ring + continue assessments-only.
- He wants longitudinal post-treatment assessment data to **prove outcomes** — directly aligns with [Value-Based Care Transition](../concepts/value-based-care-transition) and [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window).
- He declined the ring-rev-share offer: *"I'm more interested in the client just getting it for cheap."* Operator empathy > ancillary revenue.

### 11. Onboarding is now a strength
- New-patient flow is self-service: patient downloads Preda app, types name + email matching Written EMR + facility code (e.g., `EMOTION`), and Written→Preda chart sync runs at 24h. Jason: *"That just super easy because before you'd have to... it would be an arm and a leg to add a client."*
- See [Jenna Cooper interview](./jenna-internal-interview-2026-04) for VP-Implementation perspective on this flow.

## Limitations
- Single operator, n=1, biased by Jason's specific compliance environment (his state, his Joint Commission expectations).
- Jason is a long-tenured customer with both informal access (knew Robby/Eliza personally) and unusual product literacy goals — not representative of the median treatment-center buyer.
- Call format was support/training, not structured research; some pain points may be under-explored.
- Adolescent-program needs (no rings, assessments-only) only briefly mentioned; warrants follow-up.

## huml Relevance
This call is a high-density signal source for several near-term product decisions:
- **Ship a Compliance Audit report** (DocuSign-style) before next state-inspection cycle — likely Huml's highest-ROI dashboard feature for the operator persona.
- **Decouple assessments from hardware** — first-class assessments product unlocks adolescents, TRT/peptide cross-sell, and ring-pause windows.
- **Add anomaly polarity** (positive vs. negative) and a positive-feedback workflow — therapeutic and trust value.
- **Build LOC filtering + per-LOC assessment customization** — required for any multi-program facility.
- **Treat the April hardware refresh as a product event** with a customer-facing relaunch playbook.
- **Re-frame mass-communication and alumni continuity** as the [Huml Connect](../product/huml-connect) wedge into multi-site operators.

## Related Pages
- [Customer Pain Points — Treatment Center](../design/customer-pain-points-treatment-center) — Emotion's call confirms and extends sleep-reading, anomaly-polarity, and accreditation-report pain points
- [B2B Treatment Center Sales](../design/b2b-treatment-center-sales) — Jason represents the multi-site operator-buyer profile
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — Jason has been ignoring them due to alarming language and unclear polarity
- [Alert Fatigue](../design/alert-fatigue) — Direct evidence of ignore-and-tune-out behavior
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — Hardware trust gap and relaunch fatigue
- [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing) — Positive-anomaly feedback loop is a direct counter
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — Country Roads' Safe Team is the manual baseline Huml should automate
- [Episode of Care](../concepts/episode-of-care) and [ASAM Levels of Care](../concepts/asam-levels-of-care) — Drive the LOC-filtering requirement
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — Jason wants 1yr+ post-treatment assessment continuity
- [Huml Connect](../product/huml-connect) — Mass-comm and alumni continuity gaps are direct Connect wedges
- [Jenna Cooper Interview](./jenna-internal-interview-2026-04) — Internal view of the same onboarding & dashboard flows
- [Group Attendance Fraud Audit](../product/group-attendance-fraud-audit) — The acceptable framing for GPS that Jason rejected as geofencing
