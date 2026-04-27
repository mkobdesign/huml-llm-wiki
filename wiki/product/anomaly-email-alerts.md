---
type: product-surface
tags: [alerts, notifications, email, alert-fatigue]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Anomaly Email Alerts

## Summary
Huml currently pushes anomaly notifications to the care team via email, one per detected anomaly per client. At Alter, with ~36 active clients, this produces enough volume that the ops lead (Tracy) created a filter to send them all to a folder she does not read — within 4–5 days of the system going live. This is the canonical example of [alert fatigue](../design/alert-fatigue) in the current product, and it means that at least one customer's anomaly signal is currently reaching no human eyes.

## Details

### Current behavior
- One email per anomaly per client.
- Delivered to broad distribution including non-clinical ops staff.
- Subject line / sender pattern is consistent enough that users can auto-filter on it.

### Observed user behavior
- Tracy: "I filter them. I'm like, bye." She stopped reading within a week.
- Her stated reason is volume, not content — she believes the alerts may be valuable for *therapists of specific clients* but not for her role across all 36.
- She already receives ~1000 emails/day, so Huml is competing with that baseline.

### User-proposed redesign (from interview)
- **Daily digest format**, once per day.
- **Different subject line** so it doesn't get caught by existing filters applied to the current stream.
- Tracy volunteered she "probably wouldn't filter that then."

### Design implications
- **Route by role.** Per-client per-anomaly belongs to that client's assigned clinician, not to the ops lead. Ops should see aggregates (fleet health, wear compliance, census mismatches).
- **Severity gating.** Not every anomaly deserves an email; only ones that cross a clinically meaningful threshold or persist across a window.
- **Digest by default, push for acute.** Daily digest for the long tail; real-time push reserved for genuinely acute signals (e.g., combined HRV collapse + voice-biomarker shift + sleep disruption — a relapse-risk composite).
- **In-product inbox.** Email should mirror an in-dashboard feed so the clinician can triage without leaving email, and so ops can see "was this seen/actioned?"

## huml Relevance
This is the single clearest "must fix" surfaced in the Tracy interview. The current design trains customers to ignore Huml's most important output — the early warning that the whole relapse-prediction thesis depends on. Until alerts are re-routed and re-paced, the upside of better anomaly detection is capped at zero because no human is reading the result.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source
- [Alert Fatigue](../design/alert-fatigue) — underlying design principle
- [Residential Care Staff](../entities/residential-care-staff) — mis-targeted recipient today
- [Kipu Integration](./kipu-integration) — natural home for an in-product alert feed
