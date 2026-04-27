---
type: design-insight
tags: [alerts, notifications, alert-fatigue, triage, clinical-ux]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Alert Fatigue in Huml's Current Notification System

## Summary
Huml's current [anomaly email alert](../product/anomaly-email-alerts) design sends one email per anomaly per client to a broad distribution list. At Alter, this volume trained the ops lead to create an email filter within 4–5 days, after which zero anomalies reached her attention. This is the textbook alert-fatigue anti-pattern, and it is presently happening in production.

The corrective design moves are well-known from clinical informatics: (1) route by role, (2) tier by severity, (3) default to digest, (4) reserve real-time push for genuinely acute composite signals, (5) mirror alerts in an in-product feed so non-email triage is possible.

## Details

### Why current design fails
- **Wrong recipient.** Operational staff receive per-client clinical anomalies they cannot act on and that belong to someone else (the client's clinician).
- **Wrong cadence.** Real-time push for non-acute anomalies competes with ~1000 other daily emails and loses.
- **Wrong granularity.** Every anomaly is surfaced; there is no tiering between "slept 30 min less than baseline" and "HRV collapse + voice affect shift + missed check-in."
- **No feedback loop.** No way for a user to mark an alert as actioned, seen, or irrelevant — so the system can't learn and the user can't triage.

### Principles for redesign
1. **Role-based routing.** Clinician = per-client clinical alerts. Ops = fleet/operational alerts (wear gaps, pairing failures, census mismatches). Patient (mobile app) = supportive self-knowledge, not alarms.
2. **Tier by severity and composite signal.** Single-metric excursions go to digest. Multi-metric co-occurring anomalies — the pattern most predictive of relapse risk — get real-time push.
3. **Digest is the default, not the fallback.** A named, branded daily digest under a distinct subject line that won't get swept by existing Huml-related filters. Tracy explicitly asked for this.
4. **In-product feed mirrors email.** Alerts live in the [Kipu tab](../product/kipu-integration) with read/actioned state. Email is a pointer, not the system of record.
5. **Respect the quiet default.** If the clinician hasn't engaged with alerts for a class of anomaly over a window, down-weight that class's push priority automatically.
6. **Explainability inline.** Every alert shows the features that drove it, the client's baseline, and a confidence indicator. Reduces the "why is this here?" dismissal that killed adoption the first time.

## huml Relevance
This is the highest-leverage UX fix visible in the Tracy interview. Relapse-risk prediction is Huml's headline value proposition; a notification system that users have learned to filter is a direct threat to that value. Any v2 alerting work should be scoped against the target: *the clinician who should see this alert opens it the same day, most days.*

## Related Pages
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — current surface
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary evidence
- [Voice Biomarkers](../signals/voice-biomarkers) — a signal that should not fire alerts on thin data
- [Residential Care Staff](../entities/residential-care-staff) — mis-targeted today
