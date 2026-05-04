---
type: product-surface
tags: [gps, group-attendance, fraud, otp, billing, audit-trail, ur]
sources: ["What Customers Said About Hummel at Kipu — Apr 2026", "McLeod Centers for Wellbeing demo conversation"]
last-updated: 2026-04-29
---

# Group Attendance Fraud Audit

## Summary
A proposed Huml feature surfaced by *unprompted operator demand* at the Kipu Customer Event Apr 2026: cross-checking GPS-verified group-session attendance against billed group-note documentation. An OTP (opioid treatment program) operator volunteered the use case verbatim — *"We've had some locations where patients are not in group but they're in the group notes. That's exactly some fraud going on. Is that something you audit against the group notes?"* — which makes it a bottom-up product-market fit signal rather than a top-down pitch.

The feature combines [GPS / Geolocation](../signals/geolocation-gps) (was the patient at the facility?) with the existing [Kipu Integration](../product/kipu-integration) (was the group-note billed for them?) to produce a discrepancy report. It serves both fraud-detection (compliance/UR) and clinical-quality (real attendance) purposes.

## Details
### The use case
Group therapy sessions are billed per attendee. In multi-site outpatient and OTP settings, billed group notes can be created for patients who weren't actually present. This:
- Constitutes Medicaid/insurance fraud
- Inflates census/encounter metrics in reporting
- Hides the fact that the patient is missing from care (relapse risk)

Manual audit is impractical because no one is actually in the group room verifying who's there beyond the running clinician.

### How Huml can serve this
- Patient is wearing a Huml watch with GPS
- Facility group-room locations are geofenced (or addresses inferred from session metadata)
- Group session is documented in Kipu at time T for patient list P
- Huml audits: did each patient on list P have a GPS pin within geofence at time T?
- Discrepancies surfaced as a report (compliance officer / UR / billing)

### Adjacent endorsements at Kipu
- McLeod Centers for Wellbeing (Lindsay Blackmon) **"liked group location tracking"** independently when reviewing Huml — for adolescent residential/IOP/PHP. This validates the broader "GPS as group-attendance verification" frame, not just OTP fraud.
- Sober-living verification gap (Robby's sister's case) is the same shape of problem one rung down: house mother can't reliably verify outpatient attendance.

### Buyer personas this lights up
- **Compliance Manager** (e.g., Granite Wellness Centers — Jessica Alderson) — fraud detection is core to their mandate.
- **CFO / Billing Director** — clean billing protects against clawbacks.
- **CEO of multi-site OTP/IOP** — site-level visibility into operations they currently can't audit.

## huml Relevance
This is one of the strongest entry-point use cases the [Kipu customer feedback synthesis](../research/kipu-erissa-customer-feedback-2026-04) surfaced. It is a use case Huml *did not lead with* and that *landed hard*. Implications:

1. **Productize it.** Build a "Group Attendance Audit" report inside the Kipu tab — a list of group sessions in the period with a green/yellow/red attendance-verification status per attendee.
2. **Lead with it for OTP/multi-site operators.** Reorder discovery for OTP, multi-site IOP, and large outpatient prospects (Pinnacle, Discovery, Mile High) to lead with the audit use case.
3. **Compliance-officer ICP.** Compliance Managers (Granite Wellness Centers' Jessica Alderson) are often outside the clinician-buyer profile but have direct authority over fraud-prevention spend. New buyer segment.
4. **Bridges into UR defense.** Verified attendance is also defensible documentation for UR — same data, two revenue stories.
5. **Privacy guardrails matter.** Geolocation-of-attendance must be framed as facility-perimeter verification, not continuous tracking, to avoid the [surveillance-vs-support](../design/surveillance-vs-support-framing) trap.

## Related Pages
- [GPS / Geolocation](../signals/geolocation-gps) — the underlying signal
- [Kipu Integration](../product/kipu-integration) — where group notes live and the audit is consumed
- [Kipu Customer Feedback Apr 2026](../research/kipu-erissa-customer-feedback-2026-04) — the source of operator demand
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales) — the buyers and entry points
- [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing) — privacy guardrails
- [Continuous Narrative Audit Trail](../design/continuous-narrative-audit-trail) — adjacent compliance use case
