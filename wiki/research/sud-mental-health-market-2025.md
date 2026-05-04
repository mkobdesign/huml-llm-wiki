---
type: research-finding
tags: [market-sizing, sud, mental-health, access, affordability, clinician-shortage, policy]
sources: ["Canaccord Genuity, 'Digital and Tech-Enabled Health — Initiation of Coverage,' 3 April 2025", "SAMHSA 2023 NSDUH", "Mental Health America 2024 State of Mental Health", "Kaiser Family Foundation"]
last-updated: 2025-04-03
---

# US Mental Health & SUD Market Context (2025)

## Summary
Approximately 84.5M US adults had a mental illness or substance use disorder (SUD) in the prior 12 months per SAMHSA 2023; ~46.3M adults had a SUD specifically. The economic cost of mental health is estimated at $280B/year, with direct adult mental-health spend of $106.5B (2019) and employer-sponsored SUD treatment of $35.3B/year. Despite improving parity legislation (MHPA 1996, MHPAEA 2008, ACA 2010), three structural problems persist: (1) clinician shortages — ~152M Americans live in mental-health HPSAs, with one provider per ~340 people; (2) "ghost networks" where in-network directories are stale (Senate Finance Committee found only 18% of MA directory calls successfully scheduled care); (3) low in-network reimbursement (mental-health providers receive ~5% below Medicare-allowed vs. +14.7% for primary care), driving ~one-third of therapists to refuse insurance.

For SUD specifically, of 39.6M adults with SUD who did not get treatment, 36.7M "perceived they did not need it" — a self-perception gap that argues strongly for **passive, longitudinal monitoring** rather than self-report-only models. Investor capital continues to flow: mental health was the top-funded clinical indication for seven consecutive years (2018–2024), with $1.4B in 2024.

## Details

### Prevalence (SAMHSA 2023)
- 58.7M adults with Any Mental Illness (AMI)
- 14.6M with Serious Mental Illness (SMI)
- 46.3M adults with SUD (17.8% of adults)
- 20.4M with both AMI and SUD (high comorbidity)
- 12.8M adults had serious thoughts of suicide; 1.5M attempted
- Youth (12–17): 12.3% had serious thoughts of suicide; 3.3% attempted

### The Self-Perception Gap (critical for huml)
Of adults with past-year SUD who did not get treatment:
- **36.7M did not perceive they needed treatment**
- 1.9M thought they should but did not seek
- 189K sought but did not receive

This means ~93% of untreated SUD adults do not self-identify as needing care. Any platform relying solely on patient-reported symptoms will under-detect relapse risk. Passive biometric and behavioral monitoring (huml's approach) sidesteps this perception gap.

### Access & Affordability Failures
- 47% of US population lives in a Mental Health Care Professional Shortage Area (HPSA)
- 27 states need >100 additional providers to reach 1:30,000 ratio
- Psychiatrist shortage projected at 12,000 by ~2030 (20% practicing decline)
- Avg therapy session: $100–200 cash; $84 in-network ($21 patient responsibility) vs. $149 out-of-network ($60 responsibility)
- 31% of Americans say mental healthcare is financially out-of-reach (Tebra survey)
- ~1 in 10 Americans have incurred debt for mental-health treatment

### Site-of-Care Strain
- ED visits with co-occurring mental-health disorder are 52% more likely to lead to admission and take 42% longer
- ~1 in 8 ED visits involve a mental-health or SUD condition
- 40% of primary care visits involve a mental-health concern (AAFP 2021)

### Employer & Payer Trends
- 98% of employers list mental health in well-being strategies (Business Group on Health 2024)
- 8 in 10 employers expect to increase mental-health spend (Koa Health Jan 2025)
- 81% of employers offer no-/low-cost virtual counseling via telemental health
- Headspace: 51% of HR execs report increased mental-health-related leaves of absence; 96% of HR leaders believe mental-health tools reduce LoA

### Investment Landscape
- Mental health = #1 clinical indication for VC funding 7 years running
- 2021 peak: $4.9B; 2024: $1.4B (above pre-COVID baseline)
- Most public-market investment was historically facility-based (Acadia, UHS, HCA inpatient psychiatric)
- Outpatient/digital pure-plays: Talkspace, LifeStance, Teladoc/BetterHelp

## Methodology
Sell-side equity research synthesizing SAMHSA NSDUH 2023, MHA 2024 State of Mental Health, KFF, AHIP 2022 survey, APA 2024 Practitioner Pulse Survey, Business Group on Health 2024, Rock Health funding data, and primary management interviews with covered companies.

## Key Finding
The US mental-health/SUD problem is structurally undersupplied (provider shortage), under-accessed (47% in HPSAs, ghost networks), under-paid (in-network parity not yet real), and **under-self-recognized** (>90% of untreated SUD adults don't perceive a need). Passive, biometric-driven early-warning systems address the self-recognition gap that survey-and-self-report models cannot.

## Limitations
- SAMHSA NSDUH is self-reported and likely under-counts (1.7M youth refused to answer suicide-ideation questions)
- Equity research carries selection bias toward covered names
- Cost figures (e.g., $280B economic cost) are model-derived estimates, not measured

## huml Relevance
1. **TAM context**: 46M SUD adults annually is the outer envelope; residential treatment ($12K–60K per stay) and IOP ($200–500/day) define the post-acute spend that huml's monitoring extends beyond discharge.
2. **Self-perception gap is the killer use case**: huml's biometric anomaly detection is uniquely positioned to flag relapse in patients who would not self-report. This is the strongest justification for the entire passive-monitoring product thesis.
3. **Discharge cliff**: Patients leave residential care into mental-health deserts (47% HPSA) with limited in-network outpatient access. huml fills the post-[discharge transition](../concepts/discharge-transition) gap when in-person follow-up is unavailable.
4. **Clinician burden**: 82% of providers cite low reimbursement and 62% cite admin burden as reasons to refuse insurance. huml's clinician-facing surfaces (care-team dashboard) must minimize admin overhead — see [Alert Fatigue](../design/alert-fatigue).
5. **Comorbidity payoff**: Milliman 2020 — 10% of insured generate 70% of costs; 57% of those high-cost patients have a behavioral-health condition. Demonstrating reduced relapse / reduced ED utilization via huml monitoring is the value-based-care pitch to payers.

## Related Pages
- [Discharge Transition](../concepts/discharge-transition) — the cliff huml addresses
- [Talkspace](../analogous/talkspace) — virtual in-network mental health at scale
- [LifeStance Health](../analogous/lifestance-health) — hybrid in-person/virtual outpatient
- [Charlie Health](../analogous/charlie-health) — virtual IOP for high-acuity youth
- [Connections Health Solutions](../analogous/connections-health-solutions) — crisis-care alternative to ED
- [Hybrid Virtual + In-Person Care Pattern](../design/hybrid-care-model)
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics)
