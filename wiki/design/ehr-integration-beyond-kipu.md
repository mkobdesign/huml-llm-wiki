---
type: design-insight
tags: [ehr, kipu, integration, deal-breaker, net-smart, myavatar, sales]
sources: ["What Customers Said About Hummel at Kipu — Apr 2026", "Erissa Health call Apr 24 2026"]
last-updated: 2026-04-29
---

# EHR Integration Beyond Kipu

## Summary
Huml's deepest product integration today is with [Kipu](../product/kipu-integration) — the dominant SUD EMR — and operators repeatedly validated this as the right architectural call. But for the meaningful share of treatment centers running *non-Kipu* EMRs, the lack of an equivalent integration is surfacing as a hard deal-breaker. The Erissa Health conversation flagged Net Smart MyAvatar NX explicitly as a blocker; multiple EMR instances came up in Russell's keynote at the Kipu Customer Event. This is the most consequential roadmap gap surfaced in the Apr 2026 customer-feedback corpus.

## Details
### What operators actually buy when they buy "in-EMR"
The Kipu validation was unambiguous: *"half your customers don't even open the Hummel dashboard. They look at it inside Kipu."* This means Huml's *consumed surface* is the EMR, not the standalone product. For non-Kipu EMRs that means:
- Huml reports must render inside the host EMR (chart tab, sidebar, or note-attachment)
- Patient identity must reconcile against the host EMR's MRN scheme
- Anomalies must be linkable to the host EMR's encounter/episode model

### Surfaced EMRs to plan for
- **Kipu** — current; deepest integration (Kipu BI, Kipu tab)
- **Net Smart MyAvatar NX** — Erissa Health (Brian's call); flagged as potential deal-breaker
- **Others** — Russell's keynote referenced multi-EMR realities; not enumerated in the source
- (Adjacent: Salesforce as a mid-system that came up in integration planning at the conference)

### Compliance vector
The EHR-integration gap compounds with the compliance/HIPAA concern. Catherine called Arizona "the wild west of compliance." Nick noted Huml has no QSOA with Anthropic and all PHI must be de-identified for AI processing. Operators with stricter compliance postures default to **in-EMR AI vendors** because the data never leaves their EMR boundary. Huml's standalone-plus-integration architecture must convincingly answer the "does PHI leave the EMR?" question for every EMR it touches.

## huml Relevance
1. **Publish an integration roadmap.** Even before code is written, a public roadmap with target EMRs and timelines neutralizes the deal-breaker in pipeline conversations.
2. **Build a thin EMR-abstraction layer.** Don't write N bespoke integrations; define a canonical "Huml output → EMR chart tab/note" surface and adapter pattern.
3. **Prioritize Net Smart MyAvatar NX.** It's named in a live deal (Erissa). One integration unlocks one customer plus the broader Net Smart footprint in SUD.
4. **Pair every integration with a compliance posture.** PHI flow diagram, BAA scope, and whether the integration keeps PHI inside the host EMR. The PA CEO and Erissa team will both ask.
5. **Treat "in-Kipu native" as a current moat — not a permanent strategy.** The Kipu validation is real, but Kipu's recent acquisitions (e.g., [Team Recovery](../analogous/team-recovery)) signal that Kipu may build alumni/post-discharge features themselves. Multi-EMR reach is a hedge.

## Related Pages
- [Kipu Integration](../product/kipu-integration) — the working model
- [Kipu Customer Feedback Apr 2026](../research/kipu-erissa-customer-feedback-2026-04) — source
- [Episode-of-Care Boundary Problem](episode-of-care-boundary) — patient-identity reconciliation challenge that compounds when crossing EMRs
- [B2B Treatment Center Sales Motion](b2b-treatment-center-sales) — pipeline context
- [Customer Pain Points — Treatment Center](customer-pain-points-treatment-center) — adjacent operator-pain synthesis
