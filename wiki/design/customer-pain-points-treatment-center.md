---
type: design-insight
tags: [pain-points, ux-debt, hardware-reliability, anomaly-detection, reporting]
sources: ["sources/Pretaa_Updated.pdf — customer calls with Kiwi Recovery and Emotion Wellness"]
last-updated: 2026-04-30
---

# Customer Pain Points — Treatment Center

## Summary
Current treatment-center customers (Kiwi Recovery, Emotion Wellness) have surfaced five concrete pain points that the product team treats as priority UX/engineering debt. These are not theoretical — they come from active paying customers whose expansion decisions hinge on resolution. Each pain point maps cleanly to a product surface or roadmap initiative.

## Details

### 1. Hardware Reliability — Sleep Reading Anomalies
Emotion flagged a 3,770-minute sleep reading (i.e., ~63 hours) as an obvious data-pipeline failure. This is a wearable-to-platform sync issue, not a sleep biology question. **Implication:** anomaly detection layer needs sanity guards (physiologically impossible values flagged as data error, not clinical anomaly) before reaching clinician dashboards. See [Watch Battery & Compliance Friction](watch-battery-compliance-friction).

### 2. Anomaly Polarity — Positive vs. Negative
Clinicians need to distinguish a *positive* anomaly (e.g., HRV spike during a breakthrough therapy moment) from a *negative* anomaly (e.g., HRV crash signaling pre-craving stress). Today the system surfaces both as undifferentiated "anomalies." **Implication:** anomaly UI needs polarity tagging, ideally with clinical-context auto-classification. The Emotion war-veteran PTSD case showed that *positive* anomalies are also clinically valuable — they document therapeutic triggers. See [Tiered Escalation Pathways](tiered-escalation-pathways).

### 3. Accreditation-Specific Report Formats
Kiwi needs aggregated assessment data formatted specifically for Joint Commission and Massachusetts BSAS (Bureau of Substance Abuse Services). Current reporting is generic. **Implication:** report templates must be configurable by accrediting body and state regulator. This is also a sales differentiator vs. competitors.

### 4. Dashboard & Family-Facing FAQ Simplicity
Both customers asked for simpler dashboards and more intuitive family-facing FAQ content. Family FAQ is a gating artifact for adolescent program rollout (Kiwi). **Implication:** dashboard is over-dense for non-clinical users; family-facing materials are sales-enablement deliverables design owns.

### 5. Assessments-Only Deployment Mode
Customers want the option to deploy assessments without biometrics during transition periods (e.g., onboarding, between watch deployments, post-discharge tail). **Implication:** product must decouple assessment platform from biometric layer — they cannot be all-or-nothing.

## huml Relevance
These five issues are the most concrete, customer-validated UX/engineering backlog the company has. They should anchor the next product cycle. Two of the five (anomaly polarity, dashboard simplicity) are pure design problems; three (sleep reliability, report templates, assessments-only mode) are product/engineering. The anomaly polarity question in particular is a *framing* problem that propagates throughout the dashboard, alert email, and care-coach mobile experience.

## Related Pages
- [B2B Treatment Center Sales Motion](b2b-treatment-center-sales)
- [Watch Battery & Compliance Friction](watch-battery-compliance-friction)
- [Tiered Escalation Pathways](tiered-escalation-pathways)
- [Alert Fatigue](alert-fatigue)
- [Anomaly Email Alerts](../product/anomaly-email-alerts)
- [Pretaa Investment Memo](../research/pretaa-investment-memo-2026)
