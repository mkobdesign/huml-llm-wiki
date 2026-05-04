---
type: analogous-product
tags: [payer-partnership, matching-algorithm, care-coordination, telepsychiatry]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# Quartet Health

## Summary
Quartet Health (founded 2014, NYC) is a technology-enabled mental health care provider that partners with payers, health systems, CCBHCs, and FQHCs in 36 states to identify patients with unmet behavioral needs and route them to in-network care. Core IP is **SmartMatch**, an analytics-driven referral-routing engine. Acquired innovaTel Telepsychiatry in December 2021 to add owned virtual delivery capacity.

## Details
- Buyer is the payer or health system, not the patient or employer — distinct from the Lyra/Spring/Modern axis.
- Identifies high-need members (often via claims data) and proactively reroutes them.
- Owns a medical group as well as the routing layer — vertical integration.

## UX Patterns Observed
- Payer-side: dashboard surfaces unmanaged BH-needing members.
- Provider-side: warm referrals into in-network virtual psychiatry.
- Vertical integration of routing + delivery is the moat.

## What huml Could Borrow / Avoid
- **Borrow:** payer-side dashboard for surfacing high-acuity members. As [value-based care](../concepts/value-based-care-transition) contracts expand into SUD, payers will want a dashboard that surfaces "members at high relapse risk in the post-discharge window." huml's RSI is the input; payer-facing analytics the output. Strategic optionality.
- **Borrow:** outreach-based engagement (rather than waiting for self-presentation) — the same logic that drives huml's [Tiered Escalation Pathways](../design/tiered-escalation-pathways) for coach outreach.
- **Avoid:** Quartet has spent a decade integrating with claims-data infrastructure huml doesn't have. Don't replicate; partner if needed.

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [Value-Based Care Transition](../concepts/value-based-care-transition) — payer dashboard hook
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — Quartet partners with FQHCs/CCBHCs, possible channel intersection
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways)
