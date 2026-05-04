---
type: design-insight
tags: [escalation, alerts, sla, crisis, alert-fatigue, care-team]
sources: ["Brightside Health (Crisis Care SKU)", "Charlie Health (24-hour admit)", "Connections Health Solutions (23-hour observation)"]
last-updated: 2025-04-03
---

# Tiered Escalation Pathways with Named SLAs

## Summary
Multiple proven mental-health/SUD operators have converged on the same design pattern: **name the escalation tiers, attach explicit time-bound SLAs to each, and route different tiers through different surfaces.** Brightside Health productizes "Crisis Care" as a named SKU. Charlie Health promises a 24-hour admit window for IOP. Connections Health Solutions commits to a 23-hour disposition. None of them surface a continuous risk score to clinicians as the primary action signal — they bin patients into discrete tiers because tiers are decidable.

huml's current notification system (per-anomaly emails) lacks both binning and SLAs. This is a primary contributor to the documented [alert fatigue](./alert-fatigue) and the resulting "filter-to-trash" coping behavior.

## Details

### Recommended Tier Structure for huml

| Tier | Trigger Pattern | Surface | SLA |
|------|-----------------|---------|-----|
| **Watch** | Single-signal anomaly within tolerance | Daily digest only; no individual alert | Reviewed within 24 hr by coach during normal workflow |
| **Reach Out** | Multi-signal anomaly OR sustained non-wear | Care-team dashboard flag + push to assigned coach | Coach contact attempted within 4 hr |
| **Escalate** | Crisis cluster (voice + biometric + behavior) OR explicit patient distress signal | Bypass standard queue; on-call clinician notified | Direct outreach within 1 hr |
| **Crisis** | Imminent overdose / self-harm risk pattern | Route to 988 / mobile crisis / ED notification with patient consent flow pre-established | Real-time |

### Why Tiers Beat a Continuous Score
- **Decidable**: A coach reading a 0–100 risk score has no rule for action. A coach reading "Reach Out" has a defined script and SLA.
- **Auditable**: Tier transitions create a record. "Patient went from Watch to Reach Out at 2pm" is a reviewable event; "risk score rose from 47 to 53" is not.
- **Trainable**: New care-team members can be taught the tiers in an afternoon. Continuous-score interpretation requires clinical judgment that scales poorly.
- **Negotiable with payers**: Value-based-care contracts can be priced against tier-transition outcomes (e.g., "% of Reach Out flags resolved without progressing to Escalate").

### Tier-Specific Surface Routing
The critical insight is that **tiers should not all flow through the same surface**. Today, huml emails every anomaly, which is why staff filter to trash. Instead:
- Watch → daily digest only
- Reach Out → dashboard + targeted notification to assigned coach
- Escalate → SMS/page + dashboard
- Crisis → real-time pathway with pre-built consent and routing

### Time-Boxing All Open Flags
Following the Connections 23-hour observation model, every flag should have a **disposition deadline**. Open-ended flags become noise. If a Reach Out flag isn't actioned within 4 hours, it should auto-escalate, not silently age.

## huml Relevance
This is the single most actionable redesign of huml's [Anomaly Email Alerts](../product/anomaly-email-alerts) system. The Tracy interview surfaced that staff currently filter all huml emails to trash because every anomaly looks identical and actionless. Tiered routing with discrete SLAs would:
1. Reduce per-staff alert volume by ~80% (Watch tier moves to digest)
2. Make Reach Out tier visibly distinct and actionable
3. Establish a defensible escalation record for clinical and legal review
4. Create a measurable operational metric (tier-transition rates) for facility partners and payers

## Related Pages
- [Alert Fatigue](./alert-fatigue) — problem statement
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — current implementation
- [Brightside Health](../analogous/brightside-health) — Crisis Care SKU precedent
- [Charlie Health](../analogous/charlie-health) — 24-hour admit SLA precedent
- [Connections Health Solutions](../analogous/connections-health-solutions) — 23-hour disposition precedent
- [Tracy Interview](../research/tracy-alter-interview-2025-04)
