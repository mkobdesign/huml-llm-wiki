---
type: design-insight
tags: [sales, gtm, b2b, contract-structure, deployment, customer-success]
sources: ["sources/Pretaa_Updated.pdf — Investment Memo, customer calls with Kiwi & Emotion"]
last-updated: 2026-04-30
---

# B2B Treatment Center Sales Motion

## Summary
Huml's core revenue today is B2B SaaS to behavioral health treatment centers (residential, PHP, IOP, OP, detox). The sales motion is relationship-led — inbound from Robby's Kipu network — to a clinical-and-operational buying committee anchored by the medical director or program director. Standard contract: $150/patient/month, 12-month term, 80% census minimum, success-based setup fee, with month-to-month or 3-month trials offered to startup customers. Implementation takes 2 hours; expansion inside a facility flows IOP → PHP → residential → alumni.

The value customers articulate splits across five buckets: (1) clinical insight not previously possible, (2) safety/early intervention, (3) compliance and accreditation reporting, (4) patient engagement stickiness, (5) post-discharge revenue share.

## Details

### Buying Committee
- **[Medical Director / Program Director](../entities/medical-director)** — owns purchase, outcomes reporting
- **Clinicians/therapists** — use biometric data in sessions, receive crisis alerts
- **[Case Managers](../entities/case-manager)** — enforce assessment compliance, flag discharge readiness
- **[Nurse Practitioners](../entities/nurse-practitioner)** — biometric monitoring, esp. medication titration
- **Techs/line staff** — document behavioral context around anomalies
- **Peer coaches/alumni coordinators** — drive post-discharge engagement

### What Customers Actually Buy (in their words)
1. **Real-time biometric monitoring** — HRV, sleep, SpO2, HR, skin temp, motion, GPS from Samsung Galaxy Watch or ring
2. **Clinical assessments in one platform** — PHQ-9, GAD-7, PCL-5, BAM-R built in; customizable sequences by level of care; replaces standalone tools
3. **Census and compliance tracking** — who completed/missed assessments; supports Joint Commission and state BSAS accreditation
4. **Post-discharge continuity** — 6-12 month custom assessment sequences; facility revenue share on alumni
5. **Dedicated rollout support** — phased (leadership → clinicians → patients), FAQ guides, community of practice

### Customer Examples

**Emotion Wellness (residential + IOP):**
- 60-80 patient IOP census, 90% group attendance
- Leadership team monitors HRV anomalies 24/7 (modeled on Country Road's "Safe team")
- Daily 9am report review identifies non-compliant patients → triggers case manager outreach
- Biometric data reviewed in therapy sessions to ground clinical conversations
- Used HRV anomaly during PTSD discussion with war veteran to document trigger response
- Plans QR code check-ins to correlate biometric shifts with sauna/cold plunge modalities
- Expanding to second facility (June 2025, ~20 PHP + 30 IOP)
- Prefers to cover ring costs in-house, skip alumni rev-share for cheaper client access

**Kiwi Recovery (adolescent + young adult):**
- Phased rollout: 6-person leadership → 10-12 staff → young adults → adolescents
- Adolescents start with bands (sizing issue with rings); rings introduced in later phase
- Nurse practitioners monitor biometric health signals
- Clinicians review panic attack frequency/duration/intensity with patients as teaching tool
- Staff and peers wear devices to model trust with adolescent patients
- Parent/teen FAQ guides for device adoption
- Needs aggregated assessment data for Joint Commission + Massachusetts BSAS reporting
- Sees alumni rev-share as significant upside

### Contract Structure
- $150/patient/month list (realized ARPU ~$90 — heavy intro discounting)
- 12-month standard term with quarterly census reconciliation
- 80% census minimum
- Success-based setup fee where possible
- Startup customers: month-to-month or 3-month trials → 12-month after proof
- First 3 months at intro pricing
- Post-discharge rev-share is **optional** — facility chooses revenue share OR cheaper client access

### Sales Process
- Inbound from Robby's network and Kipu customer base
- Demo with leadership team → small pilot cohort → expansion
- Implementation: 2-hour onboarding, BAA signed, EMR integration via API
- Community of practice calls across customer base (peer learning, retention driver)

## huml Relevance
Three design implications:
1. **Buyer ≠ user.** The medical director buys, but five distinct roles use the product daily. Each needs their own view. Current dashboard appears to under-serve case managers (compliance enforcement) and techs (anomaly context capture).
2. **Two pricing models must coexist.** Customers split on rev-share preference. Product needs to support both "facility-pays-all" and "facility-shares-alumni" billing flows without UX compromise.
3. **Trust artifacts matter.** Staff wearing devices themselves (Kiwi) is a documented adoption pattern. Family FAQ guides are gating adolescent rollouts. These are sales-enablement deliverables design owns.

## Related Pages
- [Pretaa Investment Memo](../research/pretaa-investment-memo-2026)
- [Customer Pain Points (Treatment Center)](customer-pain-points-treatment-center)
- [Medical Director](../entities/medical-director)
- [Case Manager](../entities/case-manager)
- [Nurse Practitioner](../entities/nurse-practitioner)
- [Recovery Stability Index](../product/recovery-stability-index)
- [Kipu Integration](../product/kipu-integration)
- [Pricing & Unit Economics](../concepts/pricing-unit-economics)
