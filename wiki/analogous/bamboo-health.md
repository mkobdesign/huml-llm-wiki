---
type: analogous-product
tags: [care-coordination, real-time-alerts, pdmp, crisis-management, behavioral-health-it]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# Bamboo Health

## Summary
Bamboo Health (formed 2021 from Appriss Health's acquisition of PatientPing; HQ Louisville, KY) provides Real-Time Care Intelligence — e-notifications, care-gap closures, behavioral health capacity/referral management, crisis management, and prescription drug monitoring (PDMP). Touches >1B patient encounters/year across 2,500 hospitals, 8,000 post-acute facilities, 25,000 pharmacies, 32 health plans, 50 state governments, and 1M+ acute/ambulatory providers. Raised $33.7M PE growth in November 2023.

## Details
- Three product lines: care coordination, behavioral health, prescription monitoring.
- PDMP integration is the regulatory wedge — every state mandates prescription drug monitoring; Bamboo is embedded.
- Real-time event-driven architecture (e-notifications when a patient hits an ED).

## UX Patterns Observed
- Event-driven push notifications to care teams (not pull/dashboard model).
- State-government as customer category — under-explored channel for BH infrastructure.
- One platform spans pharmacy, payer, provider — interoperable by design.

## What huml Could Borrow / Avoid
- **Borrow:** event-driven push to care teams. huml's [Anomaly Email Alerts](../product/anomaly-email-alerts) currently push everything; Bamboo's model pushes the **right** event to the right care team member. Aligns with [Alert Fatigue](../design/alert-fatigue) and [Tiered Escalation Pathways](../design/tiered-escalation-pathways) work.
- **Borrow:** state-government channel insight — state SUD agencies and Medicaid offices are buyers Bamboo has reached and huml has not.
- **Borrow:** the PDMP integration playbook — when a SUD patient gets prescribed a controlled substance post-discharge, that's a relapse-risk signal huml could surface if it integrated with state PDMP feeds. Net-new signal class.
- **Avoid:** trying to compete on the breadth-of-network axis; Bamboo's network is a decade of integrations huml can't replicate.

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [Alert Fatigue in Huml's Current Notification System](../design/alert-fatigue) — directly opposite UX from Bamboo's targeted push
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways)
- [Anomaly Email Alerts](../product/anomaly-email-alerts)
