---
type: analogous-product
tags: [crisis-care, walk-in, ed-alternative, sud, residential]
sources: ["Canaccord Genuity Initiation, 3 April 2025, pp. 71"]
last-updated: 2025-04-03
---

# Connections Health Solutions

## Summary
Connections Health Solutions operates **24/7 walk-in behavioral-health crisis centers** as an explicit alternative to ED utilization for mental-health and SUD crises. Patients are screened within 90 minutes; 60–70% are stabilized and discharged within **23 hours** (the "23-hour observation" model). More acute cases stay an average of 3.75 days at a sub-acute stabilization center. The company operates in Arizona, Montana, Virginia, and Washington. The model addresses a documented system failure — that ED visits with a co-occurring mental-health condition take 42% longer and are 52% more likely to lead to admission than non-psychiatric visits.

## UX Patterns Observed

### 23-Hour Observation Model
A fixed time-bound stabilization window. Patients are not admitted indefinitely; the system commits to a 23-hour disposition decision (discharge, sub-acute stay, inpatient transfer). This time-boxing is operationally critical for throughput and patient expectations.

### Walk-In, No Appointment
Lowest-friction entry: no appointment, no referral, available 24/7. The crisis-care model recognizes that mental-health crises don't follow business hours.

### State-System Embedded
Connections is a **pillar of Arizona's state crisis system**, operating with state funding and integrated into 988 / mobile-crisis dispatching. This is a B2G (business-to-government) distribution model.

## What huml Could Borrow / Avoid

### Borrow
- **Time-boxed disposition**: huml flags don't get resolved indefinitely. A flagged patient should reach a disposition (false alarm, monitor closely, escalate to clinician, in-person check-in) within a fixed window (e.g., 24 hours). Open flags create alert fatigue. See [Alert Fatigue](../design/alert-fatigue).
- **Crisis-tier branching**: Some huml flags should not flow through the standard care-team dashboard — they should bypass to a 24/7 crisis pathway. The Connections model shows that crisis is structurally a different product than routine care.
- **State and government channels**: Connections' embedding into Arizona's crisis system suggests a long-term huml expansion path — state SUD systems, drug-court monitoring, and re-entry programs — beyond commercial residential facilities.

### Avoid
- huml is not a crisis-intervention service and shouldn't pretend to be. The platform should *route to* crisis services (988, Connections-style centers, ED) when signals warrant, not attempt to substitute for them. Clear scope boundaries protect both patients and the platform.

## huml Relevance
Connections Health Solutions illustrates the **operational shape of crisis care** that huml's signals should plug into. When a huml anomaly crosses a crisis threshold (e.g., voice biomarker + heart-rate spike + non-wear pattern consistent with overdose risk), the right action is not an email to a coach — it's a routed connection to a Connections-style crisis center, a mobile crisis team, or 988. huml's product design should map signal severity to real-world response infrastructure that already exists in many states.

## Related Pages
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — current routing limitation
- [Alert Fatigue](../design/alert-fatigue)
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways)
- [Charlie Health](./charlie-health) — virtual IOP escalation tier
