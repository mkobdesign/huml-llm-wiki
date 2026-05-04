---
type: user-role
tags: [family, payer, accountability, adoption, post-discharge, intervention]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "Robby interview (Apr 28, 2026)"]
last-updated: 2026-05-02
---

# Family / Loved-One

## Summary
The family member or loved one (parent, spouse, sibling, adult child) is the **third stakeholder** in huml's product, distinct from clinician and client. ASAM 4th Edition requires facilities to attempt family inclusion in the treatment episode. In the post-discharge window — where huml's commercial future lives — the family is typically the **subscription payer**, the **accountability node**, and the **adoption lever** that makes the client wear the watch at all.

The family is also the most emotionally complex stakeholder: simultaneously desperate for visibility, terrified of bad news, and prone to either over-monitoring or burning out. huml's family experience must balance reassurance, agency, and boundaries — this is not a clinician dashboard with the same data shown to a different person.

## Details

### Why the family is huml's commercial lever
- Most clients lack the executive function or financial means to subscribe themselves in early recovery
- The family already has skin in the game (often financial, always emotional)
- The family is the keeper of meaningful incentives (car, tuition, custody, contact, rent)
- ASAM mandates family-inclusion attempts → there is already a workflow point at discharge to onboard them

### The intervention parallel
A traditional intervention works because the family arrives with: (1) genuine love-statements, and (2) concrete, credible consequences. Robby's framing for Huml Connect adoption is that the discharge plan should function as a structured, ongoing intervention — not a one-time event. See [Intervention Leverage Model](../design/intervention-leverage-model).

Key rule from interventionists: **never threaten what you won't enforce**. Each broken threat raises the probability the client dies. The huml app must encode commitments the family will actually keep.

### Two family archetypes
**The over-monitor (Rachel pattern)**: control-oriented, wants to see everything, will check the dashboard 20x/day. Risk: burnout, parasocial surveillance, erosion of trust.

**The empty-nester (Rachel's mother pattern)**: loves the client, set healthy boundaries years ago, wants weekly digest only, does not want to know about every anomaly. Risk: missing a real crisis if digest is too sparse.

The family permission model must allow **both** — granular control of cadence (real-time / daily / weekly / on-anomaly-only) and depth (full data / summary / Hummel score only).

### Privacy boundary
Post-discharge, the client is no longer in the facility's care, so facility-side family-data sharing has [strict ethical constraints](../design/post-discharge-data-ethics). The family channel is **client-authorized**, not facility-authorized. The client must be able to revoke and re-grant.

### The leverage spectrum
Family leverage is highly contextual:
- 20-yo college kid with affluent parents → tuition, car, allowance
- Married client → spouse staying, custody, visitations, marriage itself
- Sibling supporting sibling (Rachel + her sister) → rent, ongoing financial support
- Adult child supporting parent → housing, contact with grandchildren

The app should let families and clients **co-author** what their specific leverage looks like rather than presenting generic incentive UI.

## huml Relevance
- Family-pays subscription is the core Huml Connect business model
- Family permission model is a foundational design surface
- Family-facing copy is a distinct voice (not clinical, not consumer-fitness, not addict-coded — closer to "you are not alone, and here is what we see")
- Existing brand-language doc ("Why Huml Exists") was written by Rachel specifically for this stakeholder: *"clinicians make high-stakes decisions; families live with uncertainty"*

## Related Pages
- [Huml Connect](../product/huml-connect) — primary product surface for this stakeholder
- [Intervention Leverage Model](../design/intervention-leverage-model) — adoption philosophy
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — privacy constraints
- [Recovery Coach (Peer Support)](recovery-coach) — complementary human role
- [Residential Care Staff (Ops Lead)](residential-care-staff) — discharge handoff partner
