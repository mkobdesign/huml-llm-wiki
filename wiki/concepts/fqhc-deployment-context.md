---
type: clinical-concept
tags: [fqhc, community-health, deployment, payer-context, low-resource, billing]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf", "research/sud-mental-health-market-2025"]
last-updated: 2026-04-01
---

# FQHC Deployment Context

## Summary
Federally Qualified Health Centers (FQHCs) are community-based outpatient clinics that serve low-income, uninsured, and Medicaid populations. They are a distinct deployment environment for huml compared to private residential SUD facilities: patients have fewer resources, care is longitudinal rather than episodic, behavioral health is often co-located with primary care, and billing flows through Medicaid PPS rates and 340B drug pricing rather than commercial cash-pay or out-of-network. Huml's April 2026 pitch deck explicitly markets to FQHCs ("Built for FQHCs") with claims of two-hour onboarding, layering on existing workflows, and no new infrastructure.

## Details

### What's different about FQHC patients vs. residential SUD patients
- **Lower digital fluency on average** and lower smartphone ownership reliability — hence huml's "no smartphone needed" pilot configuration with watch-only.
- **Housing instability**, food insecurity, and transportation barriers are baseline conditions, not edge cases. Charging the watch reliably is itself a SDOH-dependent behavior.
- **Care episodes are longitudinal, not bounded**: the patient is the FQHC's patient for years, not for the 30-90 days of a residential stay. This makes the post-discharge value frame even sharper.
- **Multimorbidity is the norm**: SUD coexists with chronic pain, mental illness, hypertension, diabetes. Biometric anomalies have many candidate causes.

### What's different about FQHC operations
- **Recovery coaches and peer support specialists are typically already on staff** at larger FQHCs, often funded via SAMHSA grants or Medicaid peer-support benefits. This is why huml's pilot model centers the coach.
- **Workflow tolerance for new tools is low**: FQHCs run thin. "Onboarding takes two hours" and "no new infrastructure" are not marketing flourishes — they are deal-breakers if untrue.
- **EHRs are heterogeneous**: Epic Community Connect, eClinicalWorks, NextGen, athenaPractice. Less likely to be Kipu (which is the residential-SUD-dominant EHR). This generalizes huml's [Kipu Integration](../product/kipu-integration) requirement to a broader API/interop story.
- **Billing pathways for digital health are improving but still patchwork**: CPT codes for Remote Therapeutic Monitoring (RTM, 98975-98981) and peer support (H0038, varies by state Medicaid) are the most plausible reimbursement routes. ICD-10 SUD mapping inside huml's Insight Engine (per the deck) suggests deliberate billing readiness.

### What's different about the pilot setup
- **Engagement incentives are explicit**: DoorDash gift cards in the Community Clinic pilot. Reflects realistic acknowledgment that FQHC patients may not have the same stay-engaged-or-lose-treatment-access leverage that residential clients face.
- **Geofencing for meeting attendance** is more salient in FQHC settings where the coach is verifying that the patient is making it to NA/AA / IOP / MAT clinic visits, not where they're already a captive audience.

## huml Relevance
This is the deployment context the [April 2026 pitch deck](../research/huml-community-clinic-pitch-2026-04) is built for. Specific design and product consequences:
- **Coach dashboard becomes the primary surface, not the clinician dashboard.** In residential, [Residential Care Staff](../entities/residential-care-staff) and clinicians are separate users; in FQHCs the recovery coach often *is* the day-to-day touchpoint, with a behavioral health clinician providing oversight.
- **The "no smartphone" config** is a real product line, not a fallback. Watch must be standalone-capable for setup, charging reminders, voice check-ins, and basic patient-facing wellness display.
- **Billing-friendly artifacts matter**: the daily wellness report and anomaly events need to be exportable as billable encounter notes (RTM time tracking, peer-support contact logs). ICD-10 mapping is one signal this is being designed for.
- **Onboarding UX must clear the two-hour bar** end-to-end: device pairing, account creation, EHR integration, baseline establishment kickoff, coach training. Each of these is a separate UX surface that compounds.
- **Volume of alerts must be tuned to FQHC coach caseloads** (often 30-60 patients per coach), not residential ratios. See [Alert Fatigue](../design/alert-fatigue).

## Related Pages
- [US Mental Health & SUD Market Context (2025)](../research/sud-mental-health-market-2025) — broader payer/access context
- [Recovery Coach](../entities/recovery-coach) — the primary user role in FQHC deployments
- [Post-Discharge 90-Day Window](post-discharge-90-day-window) — why FQHCs are well-positioned to own this window
- [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning) — the strategic shift this deployment context enables
- [Kipu Integration](../product/kipu-integration) — the precedent integration that must generalize to FQHC EHRs
- [Residential Care Staff (Ops Lead)](../entities/residential-care-staff) — contrast user role from huml's prior deployment context
