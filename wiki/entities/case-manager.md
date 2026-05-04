---
type: user-role
tags: [treatment-facility, compliance, discharge-planning, daily-user]
sources: ["sources/Pretaa_Updated.pdf — B2B section, Emotion & Kiwi customer notes"]
last-updated: 2026-04-30
---

# Case Manager

## Summary
Case managers are the operational backbone of treatment-facility workflows and one of Huml's heaviest daily users. They enforce assessment compliance, re-engage non-responders, and flag discharge readiness. Emotion Wellness's daily 9am report review — where case managers identify non-compliant patients and trigger outreach — is the canonical case-manager Huml workflow. Compliance-tracking dashboards exist for them.

## Details

### Responsibilities
- Enforce assessment compliance (PHQ-9, GAD-7, PCL-5, BAM-R) as part of treatment plan
- Re-engage patients who miss assessments or device wear
- Coordinate care across the treatment team
- Flag discharge readiness based on engagement + outcome trends
- Document for accreditation (Joint Commission, BSAS)
- Support [discharge transition](../concepts/discharge-transition) planning

### Daily Huml Workflow (Emotion Wellness Pattern)
1. **9am report review** — pull dashboard of overnight anomalies + assessment compliance
2. **Identify non-compliant patients** — missed assessments, low device wear
3. **Trigger outreach** — call/text patient or assign to floor staff
4. **Document context** — note clinical reason for compliance gap
5. **Update treatment team** — flag patients drifting toward AMA or discharge readiness

### Pain Points (from current customers)
- Anomaly polarity confusion — "Is this a good or bad spike?" (see [Customer Pain Points](../design/customer-pain-points-treatment-center))
- Report formats not always aligned with state/accreditor needs
- Re-engagement workflows currently manual; no in-product nudge templates

### Adjacent Roles
- **Techs / line staff** — document behavioral context around anomalies; support device wear
- **Case manager-adjacent at smaller facilities** — sometimes blends with peer coach or program manager

## huml Relevance
Case managers are arguably the most-affected user of any anomaly polarity, alert-fatigue, or compliance-dashboard change. They are also the role most likely to be replaced by automation in the long run if Huml's nudge/re-engagement workflows mature. Design priority: build for the case manager's *triage* job — "who do I call first today?" — and their *documentation* job — "why did this patient miss their assessment?"

## Related Pages
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales)
- [Customer Pain Points](../design/customer-pain-points-treatment-center)
- [Alert Fatigue](../design/alert-fatigue)
- [PHQ-9 & GAD-7 Assessments](../concepts/phq9-gad7-assessments)
- [Discharge Transition](../concepts/discharge-transition)
- [Medical Director](medical-director)
- [Recovery Coach](recovery-coach)
