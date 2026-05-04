---
type: analogous-product
tags: [virtual-therapy, crisis-care, suicide-risk, severe-mental-illness, in-network]
sources: ["Canaccord Genuity Initiation, 3 April 2025, pp. 70"]
last-updated: 2025-04-03
---

# Brightside Health

## Summary
Brightside Health (founded 2017) is a digital mental-health and psychiatry provider differentiated by its focus on **severe mental illness** and crisis-level acuity. Its **Crisis Care** program targets patients with elevated suicide risk and claims that 77% of patients no longer experience suicidal thoughts after 12 weeks of treatment, with 75% achieving full remission. The company is in-network with commercial, Medicare, and Medicaid (50M+ beneficiaries via Centene, BCBS Texas, CareOregon, others). Brightside makes heavy use of psychiatric nurse practitioners (PMHNPs) to alleviate psychiatrist shortages — a design choice with direct implications for huml's care-team staffing model.

## UX Patterns Observed

### Acuity-Tiered Product
Brightside explicitly markets across the acuity spectrum, with a named **Crisis Care** SKU for highest-risk patients. This is unusual — most virtual platforms fence themselves off from suicide risk for liability reasons. Brightside leans in with explicit clinical pathways and outcome metrics.

### PMHNP-Heavy Staffing
With 39K+ Psychiatric-Mental Health Advanced Practice RNs (PMHNPs) in the US — the fastest-growing nurse-practitioner specialty — Brightside scales access without competing for the scarce ~28K psychiatrists. PMHNPs can prescribe (including some controlled substances depending on state).

### Outcome-Forward Marketing
Brightside publishes specific clinical outcomes (77% suicidal-ideation resolution, 75% remission) as headline metrics, not buried in B2B decks. This is a high-trust signal for referring providers.

## What huml Could Borrow / Avoid

### Borrow
- **Acuity tiering with named pathways**: huml's signals (HRV collapse, voice biomarker shift, sleep disruption) implicitly span acuity from "check in" to "call now." Naming and surfacing these tiers in the [care-team dashboard](../entities/residential-care-staff) — e.g., "Watch," "Reach Out," "Crisis Pathway" — would be more actionable than a single severity score.
- **PMHNP awareness**: huml's care-team escalation paths should explicitly include PMHNPs as a tier between recovery coach and psychiatrist. They can prescribe MAT and intervene clinically without requiring an MD-psychiatrist who may have a 4-month waitlist.
- **Outcome-forward positioning**: huml should target a single defensible outcome metric (e.g., 30-day post-discharge relapse rate reduction) and publish it. Brightside's 77% number is doing real go-to-market work.

### Avoid
- **Fully virtual for highest-acuity SUD**: SUD relapse with co-occurring overdose risk often needs in-person intervention; a fully virtual Crisis Care path may not be appropriate. huml's facility-attached model is better-suited.

## huml Relevance
Brightside is the closest analog for the **clinical-decision-making layer** huml needs to design around relapse-risk flags. The Crisis Care branding shows that explicit, named, tiered escalation pathways are commercially viable and clinically responsible — counter to the instinct to obscure suicide-risk handling. huml should design its [anomaly alert system](../product/anomaly-email-alerts) with similar explicit tiers rather than a continuous risk score.

## Related Pages
- [Talkspace](./talkspace) — competing virtual platform with risk-detection AI
- [Anomaly Email Alerts](../product/anomaly-email-alerts)
- [Alert Fatigue](../design/alert-fatigue)
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways)
