---
type: design-insight
tags: [ethics, privacy, post-discharge, alumni, phi, hipaa, consent]
sources: ["Tracy interview Apr 2025", "Tracy follow-up Apr 16 2025"]
last-updated: 2025-04-16
---

# Post-Discharge Data Ethics

## Summary
Facility staff at residential SUD programs generally view continued access to a discharged client's biometric/PHI data as ethically out of bounds, even when technically feasible. Tracy (Alter Residential ops lead, 5 years in industry) was unequivocal: showing facility staff a discharged alumni's heart rate, sleep, etc., "seems wrong to me as somebody that's worked in the industry for five years" — they're not in your care anymore. This is a *cultural and ethical* norm in the field, not just a legal/HIPAA constraint, and it is a hard limit on any product design that treats discharged patients as if they were still under facility monitoring.

The implication for huml: the post-discharge product must be **patient-owned and patient-controlled**, not a continuation of facility surveillance. Data sharing back to a former facility's clinicians, alumni coordinator, or recovery coach is permissible only under fresh, explicit, granular patient consent — and even then the framing matters: it should feel like the patient *inviting* a coach into their data, not the facility *retaining access*.

## Details

### The cultural norm
- Care relationship ends at discharge. PHI access rights end with it (modulo retention requirements for the chart itself).
- Continued passive monitoring without an active care relationship reads as surveillance, not care.
- This norm is internalized by ops/clinical staff and is *stronger than minimum HIPAA compliance* — even if a release-of-information form would technically permit access, staff still feel uncomfortable consuming it routinely.
- Tracy was open to *offering Huml Connect to alumni* but specifically did not want to commit to letting her alumni coordinator see data without first discussing privacy/scope.

### Why this matters for product
- A facility-side dashboard that *shows alumni biometrics by default* will encounter staff resistance even if patients consented.
- A patient-owned app where *the patient chooses* whether to share with a former coach, family member, or new outpatient provider preserves the trust.
- The mental model should mirror personal health apps (Apple Health, Oura) — *the patient's data, on their device*, with explicit, revocable sharing — rather than the inpatient model where data flows to clinicians by default.

### Skepticism about self-visibility solving refusal
When asked whether discharged alumni who refused the watch in residential might wear it post-discharge if they had visibility into their own data, Tracy's honest answer was "maybe, maybe not." The hard refusers cited "I don't want to be tracked" and paranoid/severe-MH symptoms — *more visibility doesn't dissolve those concerns and may inflame them.* The post-discharge product cannot be sold as "the wearable refusers will now accept it." It needs an independent value proposition for *willing* alumni.

### Design rules
1. **Default-private.** Alumni data lives on the patient's device + their personal account, not in a facility tenant.
2. **Granular sharing, not all-or-nothing.** Patient toggles which data (mood / sleep / HR / location) is visible to which person (recovery coach / family / outpatient clinician).
3. **Time-bounded shares.** Default sharing windows expire (e.g., 30 days) requiring explicit renewal — mirrors active-care framing.
4. **Easy revocation.** One-tap unshare, with no facility-side appeal mechanism.
5. **No retroactive facility access.** A facility cannot "flip on" visibility into a former client's data; it must be an explicit, fresh patient-initiated invite.
6. **Family/loved-one access is a separate consent surface** from clinical/coach access — see [Family / Loved-One](../entities/family-loved-one).
7. **Crisis exception**, if any, must be transparent and pre-disclosed (e.g., "if your sleep + voice show a high relapse-risk pattern AND you have an active coach, the coach will be notified") — not a hidden override.

## huml Relevance
This is a foundational constraint on [Huml Connect](../product/huml-connect) and the broader post-discharge play. It also constrains how Huml positions retention/outcome reporting back to facilities: aggregate, deidentified outcome data is fine; named-patient longitudinal tracking past discharge requires fresh consent and should never default to the originating facility seeing it. Conflicts with the [Post-Discharge Positioning](./post-discharge-positioning) commercial frame must be resolved on the side of the patient — facilities can pay for *attribution-level outcome reporting* but not for *individual-patient post-discharge surveillance*.

## Related Pages
- [Post-Discharge Positioning](./post-discharge-positioning) — commercial frame the ethics must shape
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — clinical context
- [Huml Connect](../product/huml-connect) — patient-owned product surface
- [Discharge Transition](../concepts/discharge-transition) — when consent is obtained
- [Family / Loved-One](../entities/family-loved-one) — separate consent layer
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary evidence
