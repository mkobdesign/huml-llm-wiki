---
type: design-insight
tags: [dashboard, assessments, compliance, state-inspection, joint-commission, workflow, reporting]
sources: ["Call with Emotion (Jason / Emotion Wellness), Mar 5 2025"]
last-updated: 2025-03-05
---

# Compliance Audit Report (DocuSign Pattern)

## Summary
Design pattern for the highest-priority operator workflow: a weekly assessment-compliance audit report that lists, per facility and per level-of-care, exactly which patients have not completed each required assessment — with a one-click "resend / nudge" action per row. Modeled directly on the DocuSign completion-tracking pattern (an analogy proposed by Will Stempler in the Emotion call), this turns a 30-minute scavenger hunt across the dashboard into a 30-second triage view that case managers can action immediately.

This is the single most-requested operator feature surfaced in the Emotion Wellness call, and it maps directly to the **#1 buying job** of the [Treatment Center Operator/Founder](../entities/treatment-center-operator-founder) persona: passing state inspection and Joint Commission audits.

## Details

### Problem today
- Today the dashboard's Assessment Stats page requires drilling into each assessment, then each cadence, then hovering over a chart to see incomplete patients (and that hover feature was disabled due to bugs as of Mar 2025).
- Operators cannot answer the question: *"This week, who didn't do their GAD-7?"* without manual cross-referencing.
- Jason described directly: *"I got 60 patients on my program. How many didn't do a GAT-7? Having to hunt that data down — it's just time consuming."*
- State inspectors and Joint Commission auditors arrive expecting an exportable, defensible record. Today the operator must hand-build it.

### The pattern
A dedicated **Compliance Audit** view with:

1. **Weekly digest** — sent automatically (email + in-dashboard) every Monday morning, default cadence configurable per facility.
2. **Patient-by-assessment matrix** — rows = patients in census, columns = required assessments (PHQ-9, GAD-7, PCL-5, BAM, etc.), cells = ✅ done / ⏰ overdue / ⛔ missed / ➖ N/A. Color-coded.
3. **Filters** — by facility (multi-site roll-up), by level of care (PHP / IOP / OP / Alumni), by case manager, by date range.
4. **One-click resend** per cell or per row — analogous to DocuSign's "resend" button. Triggers the patient's app to re-prompt.
5. **Bulk resend** — "Nudge all 12 incomplete GAD-7s" from a header action.
6. **Exportable PDF/CSV** in a state-inspection-ready format — see [Customer Pain Points: accreditation report formats](./customer-pain-points-treatment-center).
7. **Per-row drill-down** to patient assessment history without losing audit context.

### Why DocuSign as the metaphor
DocuSign is the universal pattern for "track who's done a required form, nudge the laggards, prove completion to a third party." Operators (and case managers) already understand it. Will surfaced it organically in the call, suggesting the metaphor is sticky and immediately legible to the buyer.

### Adjacent surfaces
- **[Anomaly Email Alerts](../product/anomaly-email-alerts)** should remain separate — anomaly is real-time, compliance audit is weekly batch. Don't co-mingle.
- **[Group Attendance Fraud Audit](../product/group-attendance-fraud-audit)** is structurally similar (a compliance audit, but for GPS-verified attendance); the same UI pattern can extend.
- **Per-LOC assessment customization** is a prerequisite — see [Episode of Care](../concepts/episode-of-care). The audit must respect that PHP and OP have different required cadences.

## huml Relevance
This is plausibly Huml's highest-ROI near-term dashboard feature for the operator/founder persona:
- **Low build cost** — the data exists; it's a query + a UI.
- **Immediate compliance value** — operators face state inspections on a 1–2-year cadence and Joint Commission ongoing.
- **Differentiation vs. Kipu/Written** — EMRs track that an assessment exists, not whether scheduled cadence is being met across a programmatic battery. Huml owns the cadence; Huml should own the audit.
- **Sales narrative weight** — "we keep your accreditation paperwork ready" is a sentence every operator-founder will pay for. See [B2B Treatment Center Sales](./b2b-treatment-center-sales) and [Objective Data for UR](./objective-data-for-ur).
- **Foundation for case-management workflows** — once the audit exists, the [Case Manager](../entities/case-manager) becomes the primary daily user, freeing the operator-founder to delegate.

## Related Pages
- [Customer Pain Points — Treatment Center](./customer-pain-points-treatment-center) — accreditation-report pain this directly addresses
- [Treatment Center Operator/Founder](../entities/treatment-center-operator-founder) — primary persona for this feature
- [Case Manager](../entities/case-manager) — primary daily user once the report exists
- [PHQ-9 & GAD-7 Validated Assessments](../concepts/phq9-gad7-assessments) — the content being tracked
- [Episode of Care](../concepts/episode-of-care) — different cadences per LOC
- [Emotion Wellness Training Call](../research/emotion-wellness-training-call-2025-03) — primary source
- [Objective Data for UR](./objective-data-for-ur) — sister design pattern (audit-defense framing)
- [B2B Treatment Center Sales](./b2b-treatment-center-sales) — sales narrative integration
