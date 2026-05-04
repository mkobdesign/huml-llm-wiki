---
type: design-insight
tags: [device, theft, sales, objection-handling, samsung-watch, ama]
sources: ["What Customers Said About Hummel at Kipu — Apr 2026"]
last-updated: 2026-04-29
---

# Locked-Down Device Story

## Summary
The single most reliable objection-to-comfort flip in Huml's current sales motion. Operators almost always raise theft/resale as their first concern when shown a wearable in an SUD context — patients in active or early recovery have both incentive (cash for substances) and means (familiar pawn/marketplace channels) to liquidate hardware. Huml has a rehearsed three-beat answer that consistently neutralizes the objection: **(1) it works like a locked iPhone**, **(2) it can't be jailbroken or paired to anyone else**, **(3) the AMA scenario where we tracked one to Facebook Marketplace and recovered it**. Plus the trust stat: **4 lost out of 300+ deployed.**

This is not just an objection handler — it's a comfort frame that, once landed, lets operators say yes to deployment without owning the loss-prevention problem themselves.

## Details
### The three beats (in observed-effective order)
1. **"It works like a locked iPhone."** Concrete, universally understood metaphor. Most operators have personally experienced an Apple Activation Lock. Translates the abstract security claim into a familiar consumer experience.
2. **"You can't jailbreak it. You can't trade it for drugs."** Closes the resale-value pathway. The KY/OH/VA/IN Medicaid operator latched onto this verbatim — the absence of a black-market price *is* the deterrent.
3. **AMA → Facebook Marketplace recovery story.** A single concrete recovery narrative. When a patient leaves AMA with the watch, Huml tracks it; in one case the watch was listed on Facebook Marketplace and recovered. This converts the abstract claim into a lived proof point.

### The trust stat
*"4 out of 300+"* loss rate. Round, defensible, demonstrates real-world deployment scale. Operators do quick math: ~1.3% loss on a fleet that's recoverable anyway.

### Why it works
- **Pre-empts the operator's reputational fear.** The PA CEO wasn't worried about the hardware cost; he was worried about being the facility whose watches all walked off. The story shifts the narrative from *risk* to *managed risk*.
- **Stacks on the AMA-prediction story.** AMA → Facebook Marketplace is a single arc that ties together the [AMA Prediction Algorithm](../product/ama-prediction) (we predict it), the locked-down device (it's still ours), and the recovery (we get it back). Three product capabilities, one anecdote.
- **Removes the operator's obligation.** Operators don't want to manage device-loss tickets. The story implies *Huml owns this problem*, which de-scopes their work.

### Where it fits in the deck
Observation: operators raise theft within the first 5 minutes of every demo. Solution: surface the locked-down story in the **first** product slide, not at the objections section. It is currently treated as defense; treat it as offense.

## huml Relevance
- **Move it earlier.** First product capability slide, not Q&A.
- **Make the recovery story a one-pager.** AMA → tracked → Marketplace listing → Huml notice → recovery. Time-stamped. Use as a leave-behind.
- **Quantify the trust stat with a date.** "4 of 300+ as of April 2026" — refresh quarterly so it stays credible.
- **Pair with the [generational surveillance gap](surveillance-vs-support-framing).** The same locked-down framing reassures patients (the device can't be repurposed against them) as well as operators (the device can't be lost to fraud).
- **Adjacent for [Huml Connect](../product/huml-connect) post-discharge.** When the patient leaves the facility with the watch as part of an alumni program, the same story addresses family payer concerns about the loved one selling the device.

## Related Pages
- [Kipu Customer Feedback Apr 2026](../research/kipu-erissa-customer-feedback-2026-04) — source of the pattern
- [AMA Prediction Algorithm](../product/ama-prediction) — pairs naturally with the recovery story
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales) — sales-motion context
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — adjacent recurring objection
- [Surveillance vs. Support Framing](surveillance-vs-support-framing) — same frame, patient side
