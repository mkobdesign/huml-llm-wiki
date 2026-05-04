---
type: design-insight
tags: [identity, continuity, kipu, transitions, design-problem]
sources: ["Customer interview: Tracy (Apr 16, 2026)", "All Team Weekly Apr 27, 2026"]
last-updated: 2026-05-02
---

# Episode-of-Care Boundary Problem

## Summary
When a client transitions ASAM levels or facilities, Kipu creates a new MRN and discharges the old record. huml currently follows the EMR's lead — the watch stays paired to the old (closed) record, and the new (active) record shows no biometric history. From the care team's perspective, the patient "disappeared" and a new patient with the same name appeared. From the patient's body's perspective, nothing happened. This mismatch is huml's most consistent source of operational friction and a structural threat to the longitudinal value proposition.

## Details

### Symptoms observed
- Tracy at Alter: clients moving between SD/SJ houses don't show up in new house census; watch data feeds the closed chart
- Jenna fields these issues by email; ad-hoc manual reconciliation
- IRT (intensive residential) → step-down patients are the most common case
- AMA-prediction model loses baseline when episode resets
- Daily reports keep landing in the discharged chart even after physical move

### Root cause
Kipu issues new MRNs per episode by design (clinical/legal compliance). huml's data model treats Kipu MRN as the patient identity. The two collide at every level transition.

### What design has to do
1. **Identity layer above MRN**: Use email + DOB + name as the durable identity; treat MRN as one of N episode identifiers under the durable identity.
2. **Continuous timeline view**: Even when episodes split in Kipu, the huml UI should show one timeline — annotated with episode boundaries, not severed at them.
3. **Auto-pair on new episode**: When a known durable identity opens a new MRN, auto-suggest re-pairing the watch (or auto-carry the pairing).
4. **Discharge ≠ data deletion**: Closed-chart data should remain queryable for the care team handling the next episode.
5. **Surface the transition explicitly**: "Returning client — last seen in detox 14 days ago, sleep score 42 → now 67" is a *more* powerful clinical handoff than a fresh chart.

### The Lumina email-collision workaround
Jenna's `lumina.recovery+firstname.lastname@gmail.com` pattern (Apr 27 training) is itself a workaround for a related identity problem — Kipu requires unique emails but clients often don't have one. Both problems point to the same root: **huml needs its own identity layer rather than borrowing Kipu's**.

## huml Relevance
- This is arguably huml's most important under-the-hood engineering investment for the next 6 months.
- Without it, the AMA-prediction model, the post-discharge handoff, and the alumni Connect product all degrade at exactly the moments they need to be strongest.
- Solving this also unlocks BYOD wearables post-discharge — same durable identity, different device.

## Related Pages
- [Episode of Care](../concepts/episode-of-care) — the underlying clinical concept
- [ASAM Levels of Care](../concepts/asam-levels-of-care) — schema producing the boundaries
- [Kipu Integration](../product/kipu-integration) — current integration point
- [AMA Prediction Algorithm](../product/ama-prediction) — model depends on continuity
- [Tracy Interview — Alter](../research/tracy-alter-interview-2025-04) — primary symptom report
