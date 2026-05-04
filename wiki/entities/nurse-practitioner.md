---
type: user-role
tags: [treatment-facility, clinical-staff, medication-management, biometric-monitoring]
sources: ["sources/Pretaa_Updated.pdf — B2B section, Kiwi customer pattern"]
last-updated: 2026-04-30
---

# Nurse Practitioner

## Summary
Nurse Practitioners (NPs) at treatment facilities use Huml primarily to monitor biometric health signals during medication titration and clinical stabilization. They are a clinical bridge between the [Medical Director](medical-director)'s strategic oversight and the [Case Manager](case-manager)'s operational triage. At Kiwi Recovery, NPs are explicitly named as the role monitoring biometric health signals — especially relevant during MAT (medication-assisted treatment) titration where SpO2 changes signal opioid sensitivity, HR changes signal stimulant or stabilizer dose response, and HRV shifts signal autonomic recovery.

## Details

### Responsibilities
- Medication titration and dose adjustment
- Acute biometric monitoring (especially during detox, MAT initiation)
- Communicate biometric trends to prescribing physician
- Document medical context for clinical anomalies
- Bridge between psychiatry and primary medical needs

### Huml-Specific Use
- **MAT titration:** monitor SpO2, HR, HRV during opioid agonist (buprenorphine, methadone) dose adjustments
- **Withdrawal management:** track HR/HRV trajectory through detox protocol
- **Cardiac safety:** flag tachycardia or HRV collapse during stimulant or stabilizer initiation
- **Sleep architecture:** assess whether sleep improvement is med-driven or recovery-driven

### Why This Role Matters
NPs hold prescribing authority and direct medical liability. They are the role most likely to escalate a biometric flag into a medication change. The Huml dashboard's clinical credibility with NPs is a leading indicator of overall clinical credibility at a facility.

## huml Relevance
Design implication: NP-facing views need **time-aligned medication-event overlays** on biometric trends. "HRV dropped on day 3 of buprenorphine titration" is a different clinical question than "HRV dropped during morning group." Today the dashboard does not appear to support this overlay natively — a likely design priority for the medical/MAT track.

## Related Pages
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales)
- [SpO2 / Respiratory](../signals/spo2-respiratory) — particularly relevant for OUD/MAT
- [Heart Rate](../signals/heart-rate)
- [Heart Rate Variability](../signals/heart-rate-variability)
- [Medical Director](medical-director)
- [Case Manager](case-manager)
