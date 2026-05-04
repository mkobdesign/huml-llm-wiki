---
type: research-finding
tags: [market-sizing, behavioral-health, healthcare-it, funding, accessibility, employer-benefits, ehr]
sources: ["William Blair, Healthcare Mosaic: Behavioral Healthcare Market Remains Strong as Demand Continues to Exceed Supply, July 24, 2024 (Ryan S. Daniels, CFA)"]
last-updated: 2026-04-29
---

# William Blair Behavioral Healthcare Mosaic — July 2024

## Summary
William Blair's 35th Healthcare Mosaic report frames US behavioral health as the most demand-supply imbalanced segment of healthcare. Demand is at an all-time high (65% of adults concerned about own/family mental health, up 15pts since 2020; 73% report struggling in the past year per Redbox Rx; only 37% of strugglers seek care, with cost the top barrier). Supply remains crippled by narrow networks (65% of MA psychiatric networks are "narrow"; 51% of US counties have **zero** psychiatrists in MA plans), 3.5x higher out-of-network use vs. medical/surgical, and 19pp lower EHR adoption among psychiatric vs. acute hospitals. Mental health has been the **#1 funded clinical indication** in all of digital health every year since 2020, ~2x the next category.

The report's central forward thesis: behavioral-health-focused infrastructure-as-a-service (**BH-IaaS**) — purpose-built EHRs, credentialing/licensure platforms, workforce automation, measurement-based care, and patient-monitoring/biomarker tools — is the most investable subsegment because the BH provider workforce was excluded from prior CMS HITECH stimulus and remains digitally underbuilt. CMS 2024 PFS rules and proposed 2025 rules explicitly add payment for IOP, crisis psychotherapy (150% of PFS rate), digital tools, MFTs/MHCs as Medicare providers, and post-discharge follow-up after suicide/overdose risk.

## Details

### Demand-side data points
- **65%** of adults concerned about own/family mental health (CVS/Morning Consult 2024); **77%** concerned about US mental health overall.
- **73%** of Americans struggled with mental health in past year; only **37%** of those with worsening symptoms sought professional care; **cost** is the top barrier among the 63% who didn't.
- **51%** experienced depression/anxiety/other condition in past year (Gallup); **22%** said it disrupted normal activities.
- Lyra State of Workforce Mental Health: stress 40%, anxiety 32%, burnout 20%, depression 20% top issues; **94%** of HR leaders rate mental health benefits "very important" (vs. 36% in 2022); **65%** of US workers say mental health affected job performance.
- NAMI: 52% felt burned out from job; 36% said mental health suffered from work demands; 27% considered quitting because of work's mental health impact.

### Inequity cost data
- Mental illness costs US economy **~$282B/yr** (NBER) — equivalent to an average recession.
- Deloitte/Meharry: mental health inequities could cost **$14T cumulative through 2040**, escalating to **$1.3T/yr by 2040** (~$42K per person) if unaddressed.
- Premature deaths (suicide, SUD, undertreated MH) cost **$278B (2016–2020)**; could reach **$912B by 2040**.
- ED overutilization tied to MH: **$5.3B in 2024**.
- Behavioral health unit costs grew **>50% since 2020**; ~30% of health plans now list BH in top-3 cost inflators.

### Supply-side gaps
- **65%** of MA psychiatric networks are "narrow" (<25% of providers in service area); vs. 43% Medicaid managed care, 39% ACA.
- **51% of 1,905 US counties have no psychiatrists participating in MA plans.**
- Patients go out-of-network **3.5x more often** for BH than for medical/surgical, even on telehealth.
- 4 in 10 therapists planning to raise fees in 2024 on top of a third who raised in 2023.
- 86% of acute hospitals adopted certified EHRs vs. **only 67% of psychiatric hospitals**.

### CMS regulatory tailwinds
- 2024 PFS final rule: MFTs and MHCs can enroll as Medicare providers; new "outpatient behavioral health" facility-specialty category for MA network adequacy with 10% time/distance credit; IOP payments finalized; general (vs. direct) supervision allowed at FQHCs/RHCs; 150% PFS rate for crisis psychotherapy delivered outside healthcare settings.
- Proposed 2025 PFS: payments for **safety planning interventions and post-discharge follow-up after suicide/overdose risk**; new payment/coding for **digital behavioral health tools**; payment for behavioral health specialist consults.
- SAMHSA + ONC Behavioral Health IT Initiative — $20M+/3yrs to define BH-specific data elements.

### BH-IaaS investment areas (the four William Blair flags)
1. Staffing efficiency, credentialing, licensure (Grow Therapy, SonderMind, Headway, CertifyOS, Axuall, Medallion, SimplePractice).
2. Workforce automation / real-time clinician feedback (Eleos Health, Abridge, Ambience).
3. Measurement-based outcomes & analytics (NeuroFlow + Owl, Blueprint Health).
4. **Patient monitoring / biomarker-based digital diagnostics** — explicitly called out: voice analysis, eye movement, wearables. Named: **Kintsugi** (~$34M raised), **Sonde Health** ($21M Series B late 2022), **HealthRhythms** ($22M Series A March 2023).

### Funding & M&A signal
- 2021: 704 BH deals; 2022: 442; 2023: 295; 1H 2024: 126 — "steady" despite macro.
- Mental health = #1 funded clinical indication in healthcare every year since 2020 ($0.7B 1H24, ~2x next category).
- Notable rounds: Talkiatry $130M Series C (Jun 2024), Headway ~$100M (Jul 2024, ~$2.3B valuation), Grow Therapy $88M Series C, Two Chairs $72M, Pelago $58M, Brightside $33M Series B, Eleos Health $40M Series B, InStride Health $30M Series B.

## huml Relevance
This report is the macro context that justifies huml's existence and frames the TAM, but more importantly it **explicitly names patient monitoring via biomarkers and wearables as one of the four investable BH-IaaS subsectors** — placing huml in a recognized investor category with named comps (Kintsugi voice biomarkers, Sonde Health, HealthRhythms wearables). Several specific implications:

1. **Voice biomarker validation as category.** The report calls out Ellipsis Health and Eleos as platforms detecting depression/anxiety/stress from speech semantics — same thesis class as huml's [Voice Biomarkers](../signals/voice-biomarkers) / [Canary Speech](../analogous/canary-speech) layer. Investor pattern-match exists.

2. **Post-discharge follow-up reimbursement is now a CMS line item.** Proposed 2025 PFS introduces explicit payment for post-discharge follow-up after suicide/overdose risk — a near-direct fit for [huml's post-discharge positioning](../design/post-discharge-positioning) and the [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) value frame. Argues for huml to track this rule's finalization.

3. **CCBHCs and FQHCs as channels.** Qualifacts serves ~1/3 of CCBHCs across all 50 states; Netsmart's myEvolv is the FQHC/community-care EHR leader; Streamline serves SUD treatment centers. These are integration partners, not competitors, and are the EHR layer for huml's [FQHC deployment](../concepts/fqhc-deployment-context) ambition. See [EHR Integration Beyond Kipu](../design/ehr-integration-beyond-kipu).

4. **Employer channel is real.** 94% of HR leaders rate MH benefits "very important." Lyra, Spring Health, Modern Health, Headspace are entrenched. If huml ever pivots a Connect-style consumer app to employer EAP, this is the buyer set — but it's crowded.

5. **Out-of-network economics.** BH patients pay 3.5x more often out-of-network than medical/surgical patients; in-network reimbursement is structurally low. This frames why huml's revenue model is **B2B treatment-center contracts** (see [Pricing & Unit Economics](../concepts/pricing-unit-economics) and [B2B Treatment Center Sales](../design/b2b-treatment-center-sales)) and not professional-fee billing.

6. **Measurement-based care is the bridge to value-based care.** NeuroFlow's acquisition of Owl, and the report's repeated emphasis on outcome measurement, line up with huml's [Recovery Stability Index (RSI)](../product/recovery-stability-index) and [Hummel Score](../product/hummel-score) as the objective-outcome layer that payers will demand. Reinforces the [Value-Based Care Transition](../concepts/value-based-care-transition) thesis.

7. **AMA / no-show prevention is a quantified pain.** Lyra reports 51% of patients switch providers; <50% stay with first provider. Treatment retention is a known metric category. huml's [AMA Prediction Algorithm](../product/ama-prediction) speaks directly to this language.

## Limitations
- Report is broker-research (William Blair seeks IB business with covered companies) — has commercial bias toward bullish framing.
- No primary clinical evidence — synthesizes secondary surveys and CMS rule announcements.
- No SUD-specific deep dive; addiction is mentioned only in passing alongside general mental health. huml's specific category (passive biometric monitoring for SUD recovery) is not directly addressed — the closest analog is the wearable-biomarker bullet under "Patient Monitoring," which lists three companies, none of which are SUD-focused.
- Funding data through 1H 2024 only; lags ~2 years behind huml's current commercial timeline.

## Methodology
Industry thematic report; synthesis of public surveys (CVS/Morning Consult, Gallup, NAMI, Lyra State of Workforce, West Health/Gallup, Kaiser Family Foundation/CNN, RTI International, PwC, Deloitte/Meharry, NBER), CMS rule releases, ONC/SAMHSA data, Pitchbook funding data, and Rock Health Q2 2024 report. Plus 40+ company profiles.

## Key Finding
Mental health remains the single largest unmet-demand category in US healthcare, has been the #1 funded clinical indication in digital health every year since 2020, and the workforce/IT supply side is structurally underbuilt due to historical exclusion from HITECH. Behavioral-health-focused infrastructure-as-a-service (BH-IaaS) — including biomarker-based patient monitoring — is the durable investment thesis. CMS is leaning in with reimbursement for digital tools, post-discharge follow-up, and crisis care.

## Related Pages
- [US Mental Health & SUD Market Context (2025)](../research/sud-mental-health-market-2025) — older market sizing; this report extends and refines the demand-side numbers
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — proposed CMS 2025 PFS post-discharge follow-up payments are direct tailwind
- [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning) — investor pattern-match for biomarker-based monitoring is now explicit
- [Pricing & Unit Economics](../concepts/pricing-unit-economics) — explains why huml runs B2B not professional-fee given OON dynamics
- [Value-Based Care Transition](../concepts/value-based-care-transition) — measurement-based-care thread runs through this report
- [Voice Biomarkers](../signals/voice-biomarkers) — Ellipsis/Eleos are voice-semantic comps in the report
- [Talkspace](../analogous/talkspace), [LifeStance Health](../analogous/lifestance-health), [BetterHelp (Teladoc Health)](../analogous/betterhelp-teladoc), [Brightside Health](../analogous/brightside-health), [Headspace](../analogous/headspace) — covered companies, prior pages
- [EHR Integration Beyond Kipu](../design/ehr-integration-beyond-kipu) — Netsmart, Qualifacts, WellSky, Streamline are the non-Kipu EHR universe huml must reach
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — Netsmart myEvolv is the dominant FQHC EHR
- [Headway](../analogous/headway), [Lyra Health](../analogous/lyra-health), [Spring Health](../analogous/spring-health), [Grow Therapy](../analogous/grow-therapy), [Quartet Health](../analogous/quartet-health), [Eleos Health](../analogous/eleos-health), [Bamboo Health](../analogous/bamboo-health), [NeuroFlow](../analogous/neuroflow) — new analogous-product profiles drawn from this report
