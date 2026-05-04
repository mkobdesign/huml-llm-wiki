---
type: design-insight
tags: [notifications, alerts, anomaly, email, ux-pattern, role-routing]
sources: ["Tracy interview Apr 2025", "Tracy follow-up Apr 16 2025"]
last-updated: 2025-04-16
---

# Alert Fatigue in Huml's Current Notification System

## Summary
Huml's current per-anomaly email alert stream produces alert fatigue at the operations layer. Tracy (ops lead at Alter Residential, ~36 active clients across 6 houses) filtered all Huml anomaly emails to trash after 4-5 days of attempted triage. Her stated reasoning: she already gets ~1000 emails/day, the per-event volume was overwhelming, and crucially **she is not the right recipient** — she views the alerts as belonging to "the particular client's therapist," not to ops. The result is a 0% read rate at her node, regardless of any individual alert's clinical importance.

The fix is structural, not cosmetic: alerts must be (1) **routed by role** so ops gets ops-relevant signal and clinicians get clinical signal, (2) **bundled into digests** for non-actionable awareness, and (3) **reserved for acute, role-appropriate, action-required events** as real-time pushes. Tracy explicitly endorsed a daily digest format — "I'd be way more interested in that. I probably wouldn't filter that."

## Details

### Why the current design fails
- **One channel, one cadence, one recipient list** — every anomaly type for every patient lands in the same inbox at the same urgency.
- **Wrong role** — ops staff don't act on a single HRV deviation for a single patient; therapists might.
- **No digest option** — even a willing reader can't batch-process awareness-level signals.
- **Volume scales linearly with census** — 36 patients × multiple signals × multiple anomaly types = unreadable.
- **No filter learning** — once filtered, the system has no way to recover the user's attention.

### What Tracy's behavior tells us
- Filtering is *fast* — she gave up in under a week.
- Once filtered, the channel is dead. There is no "I'll look at the important ones."
- The user blames the *channel*, not the underlying clinical signal — meaning a redesigned channel can recover trust.
- She *wants* to know things, just not this way: she actively engages with reports inside Kipu and pulls them up for clients.

### Design principles for redesign
1. **Route by role.** Ops/care staff get a daily digest of compliance + wear-time + escalations they can act on ("3 clients haven't worn watch in 24h," "Watch unpaired during transfer"). Therapists/clinicians get per-patient anomaly summaries scoped to their caseload. Medical Directors get program-level rollups.
2. **Tier alerts by SLA.** See [Tiered Escalation Pathways](./tiered-escalation-pathways). Real-time push reserved for Crisis tier; Reach Out tier batched into 1-2x daily digest; Watch tier visible only in dashboard.
3. **Digest by default, push by exception.** Make the daily digest the primary cadence; real-time only for life-safety or workflow-critical events.
4. **Distinct sender/subject lines** so digests don't inherit the trash filter the user already built. Tracy specifically noted she'd need to re-train her filters.
5. **Inline action** — digest items should link directly into the Kipu Huml tab pre-scoped to that patient, so triage is one click.
6. **Respect existing inbox load.** A user with 1000 emails/day has zero tolerance for added volume. Every notification must justify its existence.

### What ops actually needs to be alerted on
From Tracy's behavior, ops-relevant push events are *operational*, not clinical:
- Watch unpaired or stopped syncing
- Wear-time below threshold for X hours (compliance trigger)
- Client transferred between houses but not re-paired (the [episode-boundary problem](./episode-of-care-boundary))
- New intake needs a watch paired

Clinical anomalies (HRV drop, sleep fragmentation, voice biomarker shift) belong on a *clinician's* dashboard or digest — not in the ops inbox.

## huml Relevance
This is one of the highest-leverage UX fixes in the current product: it costs nothing in clinical capability and recovers the trust of the most engaged ops user at Alter. Cross-references to [Tracy interview](../research/tracy-alter-interview-2025-04) and [Anomaly Email Alerts](../product/anomaly-email-alerts). The redesign should be coordinated with role definitions in [Residential Care Staff](../entities/residential-care-staff), [Recovery Coach](../entities/recovery-coach), [Case Manager](../entities/case-manager), and [Medical Director](../entities/medical-director).

## Related Pages
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — the artifact being redesigned
- [Tiered Escalation Pathways](./tiered-escalation-pathways) — SLA framework for alert tiering
- [Clinician Pre-Visit Primer](./clinician-pre-visit-primer) — what a clinician should see when an alert routes to them
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary evidence
- [Residential Care Staff](../entities/residential-care-staff) — role mismatch source
- [Episode-of-Care Boundary](./episode-of-care-boundary) — operational alert use case
