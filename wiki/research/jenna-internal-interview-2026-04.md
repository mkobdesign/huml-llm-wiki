---
type: research-finding
tags: [internal-interview, implementation, customer-success, jenna-cooper, onboarding, dashboard]
sources: ["Jenna - Mike connect Apr 14, 2026"]
last-updated: 2026-05-02
---

# Jenna Cooper (VP Implementation) Interview — April 14, 2026

## Summary
First extended interview between Mike O'Brien and Jenna Cooper, huml's customer-facing implementation lead. Jenna is responsible for the entire post-sale customer journey: API integration setup, watch-pairing training, weekly check-ins, and translating clinical-team feedback back to the dev team. The conversation surfaced customer archetypes, onboarding challenges, and her informal observations of which features customers actually use vs. ignore.

## Methodology
- ~45 min Zoom call, transcript via Granola
- Pre-onboarding context conversation, not formal user research
- Jenna joined Huml ~April 2025 (one year tenure at the time)
- Background: master's in public health policy + healthcare consulting/implementation roles; introduced to Robby through her sister's friendship with him

## Key Findings

### 1. Customer archetypes by readiness
**The dream (Alter Behavioral Health, CA — Tracy)**
- Structured, prepared
- Three pre-implementation training sessions before any watches arrive
- Whole core team has logins and knows how to navigate before deployment
- Most successful implementation; minimum grievances

**The frustrating (Lumina, multiple states)**
- Multiple implementations in CA + other states
- Trying to set up but communication breakdowns
- Only Jen's number reachable; nobody else returns calls/emails
- Successful CA implementation eventually (Apr 27 training)

**The plateaued (Country Roads, OK — Pathways Recovery)**
- Implemented Sep/Oct 2025; didn't catch on
- January 2026 reset; Robby was overly involved due to relationship with founder Drew, undermining Jenna's lead
- Angela is the super-user; wears a Garmin personally; values the body-awareness teaching angle
- Drew (founder) departed for Warrior Heart (April 2026); Country Roads on pause

### 2. The onboarding evolution
Jenna went to the first 2 implementations in person, then realized: "this is not a great use of firm resources." By the third (CA), no in-person required. The process now:
1. Contract signed
2. Reach out for API credentials, facility locations, WiFi info
3. Schedule 30–60 min onboarding call with the whole team
4. Multiple training sessions before watch deployment
5. Weekly recurring check-ins post-deployment

### 3. Key dashboard usability gaps Jenna sees
- Dashboard is "not always intuitive"
- Outputs are "not as user-friendly as they can be"
- Most customers don't even use the huml dashboard — they only use Kipu's huml tab
- This means the dashboard's value is currently *near zero* for many customers

### 4. The communication friction pattern
- Customers want to text Jenna
- Jenna refuses (boundaries) — wants documented communication
- Robby's style is "shoot me a text" — incompatible with scaling
- Standing weekly meetings work for some clients (Alter, Country Roads), but many operators "don't have that habit" and prefer ad-hoc

### 5. The data-doesn't-flow-to-Kipu blocker
Lumina's daily reports were not flowing to Kipu's huml tab during early deployment due to instance setup issues. This is a recurring early-deployment failure mode. Until daily reports flow to Kipu, customers see no value (because they don't use the huml dashboard directly).

### 6. Jenna's role in product feedback loop
Jenna explicitly translates client-speak to dev team. She says "don't even understand what machine learning was until Pat explained it last week" — a feature, not a bug, of her role: she preserves customer voice without filtering it through a technical lens.

### 7. The patient-app gap
Jenna confirmed: "no patients are actually in the app" yet. The future state is post-discharge wearable continuity + patient self-view. This is exactly the gap Mike's Q1 work targets.

### 8. Interaction with Tracy (Alter) and the broader team
Weekly call with Alter team (~6–7 people, including Tracy, Michelle, Katarina, Nilou) on Thursdays. Jenna's stated goal on these calls: keep them familiar with the system, keep data at their fingertips, surface specific use cases ("someone did a voice biomarker — let's look at it"). She's actively coaching them on clinical use of biometric data.

## Limitations
- Single internal-perspective conversation — biased toward implementation lens, not engineering or sales
- Jenna's tenure is ~1 year; lacks long-term historical context Robby/Rachel have
- Customer characterizations are her perceptions, not their self-reports
- Pre-research orientation conversation — not designed as formal research

## huml Action Implications
1. **Daily-report-to-Kipu flow is the critical value-delivery moment** — when it works, customers are happy; when it breaks, customers are blind. This should be hardened.
2. **Dashboard usability matters less than expected** — most customers consume via Kipu, not dashboard. Dashboard redesign should target the minority of power users (Tracy/Alter pattern) and the alumni-coordinator post-discharge use case.
3. **Patient app is the missing surface** — confirmed by Jenna's framing.
4. **Standing weekly check-ins are the right cadence for Tier-1 customers** — Mike should join Alter's Thursday call as a fly on the wall.
5. **Customer success scaling problem** — Jenna can't be the only contact; need either a CS hire or a self-service dashboard/playbook for Tier-2 customers.
6. **Onboarding playbook should be productized** — the structured pre-deployment training that worked for Alter should be templated.

## Related Pages
- [Tracy Alter Interview Apr 2025](tracy-alter-interview-2025-04)
- [Lumina Training Apr 2026](lumina-training-2026-04)
- [Kipu Integration](../product/kipu-integration)
- [Anomaly Email Alerts](../product/anomaly-email-alerts)
- [Residential Care Staff (Ops Lead)](../entities/residential-care-staff)
- [Daily Report](../product/daily-report)
