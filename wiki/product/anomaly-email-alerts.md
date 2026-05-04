---
type: product-surface
tags: [notifications, email, anomaly, alerts, current-state]
sources: ["Tracy interview Apr 2025", "Tracy follow-up Apr 16 2025"]
last-updated: 2025-04-16
---

# Anomaly Email Alerts

## Summary
Huml currently delivers anomaly notifications to facility staff as **per-event emails** — one email per anomaly per patient per signal. There is no role-based routing, no digest mode, no in-product alternative, and no tiering by clinical urgency. The result, observed at Alter Residential, is total user abandonment: Tracy (ops lead, ~36 patients across 6 houses) filtered the entire stream to trash within 4-5 days and never returned to it. She characterized the right recipient as "the particular client's therapist," not herself — but the system has no mechanism to route to that recipient.

This surface is the **#1 highest-leverage redesign target** in the current Huml product based on direct user evidence. Replacement requires routing by role, digest-by-default cadence, tiered SLAs, and a distinct sender identity to escape existing trash filters.

## Details

### Current behavior
- One email per detected anomaly
- Sent to ops/admin contact at the facility
- No bundling, no daily summary, no scope-by-caseload
- No clinical tiering (HRV blip vs. acute panic event treated identically)
- No deep-link into Kipu Huml tab — user must navigate manually

### Observed user response
- Tracy: "They're frequent. I can't." → filtered to trash
- Already gets ~1000 emails/day from other sources
- Stated preference: **once-per-day digest** at start or end of day. "That'd be cool. I'd be way more interested in that. I probably wouldn't filter that."
- Notes that the digest will need a *different name/sender* so it doesn't auto-hit her existing trash filter

### Why per-event emails are wrong even before role routing
- The signal-to-noise ratio of biometric anomalies in SUD recovery is structurally low — most anomalies are not clinically actionable in real time.
- Email is a poor channel for time-sensitive clinical decisions anyway (no read receipts, no escalation if unread, no acknowledgment).
- Acute clinical events warrant *push notification + in-product banner*, not email.
- Awareness-level anomalies warrant *in-dashboard surfacing*, not email at all.

### Redesign requirements (synthesis from research)
1. **Role-routed**: ops sees compliance/operational events; clinicians see per-patient clinical anomalies scoped to their caseload; medical directors see program-level rollups.
2. **Tiered**: Watch / Reach Out / Crisis with distinct cadences per [Tiered Escalation Pathways](../design/tiered-escalation-pathways).
3. **Digest-default**: daily AM digest is the default cadence for non-Crisis tiers.
4. **Push for Crisis only**: real-time push (email + SMS + in-product) reserved for life-safety/clinical-crisis tier.
5. **Distinct sender identity**: separate sender domain/name for digests so they don't inherit the trash filter built for the per-event stream.
6. **One-click triage**: each digest item deep-links into the Kipu Huml tab pre-scoped to that patient, with the [Clinician Pre-Visit Primer](../design/clinician-pre-visit-primer) ready to go.
7. **Wear-compliance digest** as a distinct daily artifact for ops — "3 clients haven't worn watch in 24h" — separate from clinical anomalies.

## huml Relevance
Direct path to recovering trust at the most-engaged customer (Alter) and likely-similar wins at other facilities. Should be sequenced *before* expansion of anomaly *types* — adding more anomaly classes to a stream that's already filtered to trash compounds the problem rather than adding value.

## Related Pages
- [Alert Fatigue](../design/alert-fatigue) — design principle
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — SLA framework
- [Clinician Pre-Visit Primer](../design/clinician-pre-visit-primer) — what the digest item should open into
- [Kipu Integration](./kipu-integration) — deep-link target
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary evidence
- [Residential Care Staff](../entities/residential-care-staff) — wrong-recipient role
