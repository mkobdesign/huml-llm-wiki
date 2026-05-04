---
type: design-insight
tags: [documentation, audit-trail, billing, provider-bht-nurse, peer-review, ur]
sources: ["What Customers Said About Hummel at Kipu — Apr 2026"]
last-updated: 2026-04-29
---

# Continuous Narrative Audit Trail

## Summary
Jay opened the Kipu conference conversation with this pain point and it surfaced in nearly every subsequent operator dialog: **the provider, the BHT (behavioral health tech), and the nurse all write different notes for the same patient on the same day**, and the UR / billing person can't reconcile them. When a payer requests a peer-review or audit, the inconsistency itself is grounds for denial. Huml's continuous biometric record is, in operator framing, the single coherent narrative that all three role-views can hang from — *"the patient's body is telling the same story to everyone."*

## Details
### The pain
- Provider note: progress-toward-goals, often written hours after the encounter
- BHT note: behavioral observations on the floor, often shift-aggregated
- Nurse note: vitals, medication response, often charted at med-pass intervals
- These three views diverge on tone, focus, and even factual claims
- UR reviewer reading all three together sees inconsistency, asks for clarification, denies the day

### How Huml's data acts as audit trail
- **One time-aligned biometric record.** HRV, HR, sleep, voice biomarker, RSI — all timestamped against the day.
- **Anomaly events with objective timestamps.** "Panic-pattern HR event at 14:32" anchors the BHT's "patient anxious in afternoon group" and the nurse's "prn requested at 15:00" and the provider's "poor stress tolerance noted."
- **A continuous score (RSI) that doesn't disagree with itself.** Three role-views, one objective signal underneath them.

### What this enables
1. **UR defense.** Same data → see [Objective Data for UR](objective-data-for-ur).
2. **Internal QA.** Facility QI teams can spot which role-view is drifting from reality.
3. **Peer review preparation.** A peer-review packet can include the biometric trace alongside the three notes.
4. **Documentation-time reduction.** When the biometric record carries the longitudinal narrative, individual notes can be tighter and faster — feeds Kara's claimed *50–62% reduction in documentation time at maturity*.

## huml Relevance
- Build a "Day Reconciliation" view in the [Kipu tab](../product/kipu-integration) showing the day's biometric trace alongside provider/BHT/nurse note timestamps. This is the literal artifact of the audit-trail value prop.
- Frame Huml as *anchoring* clinician documentation, not replacing it. Clinicians are wary of AI-generated notes (compliance, liability); biometric anchoring is additive.
- Pair with the Group Attendance Fraud Audit feature as a "Documentation Integrity" product line.

## Related Pages
- [Kipu Customer Feedback Apr 2026](../research/kipu-erissa-customer-feedback-2026-04) — source
- [Objective Data for UR](objective-data-for-ur) — same data, different revenue lever
- [Group Attendance Fraud Audit](../product/group-attendance-fraud-audit) — adjacent audit feature
- [Recovery Stability Index (RSI)](../product/recovery-stability-index) — the unifying score
- [Kipu Integration](../product/kipu-integration) — surface where this lives
