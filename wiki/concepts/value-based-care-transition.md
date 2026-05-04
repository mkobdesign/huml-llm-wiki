---
type: clinical-concept
tags: [value-based-care, payers, contracts, outcomes, billing, regulatory, market-trajectory]
sources: ["Kipu Conference Apr 23, 2026", "All Team Weekly Apr 27, 2026", "Birds of a Feather Apr 23, 2026"]
last-updated: 2026-05-02
---

# Value-Based Care Transition

## Summary
Major commercial payers are signaling a transition from fee-for-service (FFS) reimbursement to **value-based contracts** in SUD/behavioral health within roughly the next 2 years. Under value-based contracts, facilities are paid based on outcomes (completion rate, readmission rate, time-in-recovery) rather than per service delivered. Operators currently have no infrastructure to produce the objective outcome data these contracts require — their entire outcomes story today is "AMA rate + completion rate," computed manually.

This is the most important market-trajectory signal for huml. Biometric continuity + voice biomarkers + cross-episode identity + Hummel score is precisely the substrate that makes value-based contracting *possible* for facilities. huml's commercial pitch shifts from "5.6 extra UR days" (FFS world) to "value-based contract readiness" (next world) — a much larger TAM with much stickier customer relationships.

## Details

### Current state (FFS)
- Pay per day of treatment delivered
- Authorization fights are about extending stays
- Outcome data is manual, narrative-heavy, nurse-vs-doctor-note inconsistent
- huml's UR-justification ROI fits this world

### Emerging value-based models (per Rachel + conference signals)
- **Bonus/penalty against AMA rate**: "if AMA% doesn't increase, we pay you X; if it decreases, we pay extra dollars/day"
- **Per-episode flat payment**: X dollars per treatment episode regardless of length
- **Outcome quality bonuses**: payments tied to PHQ-9/GAD-7 score improvements, time-in-recovery, readmission avoidance
- **Tiered network rates**: high-performing facilities get higher in-network reimbursement (per Optum's CEO, who is a huml investor)

### Why payers are motivated
- Cost reduction — paying for outcomes, not stays
- Lawsuit exposure — recent lawsuits over claim denials are pushing them toward objective-data-defended decisions
- Regulatory pressure — CMS/Medicaid following commercial trends

### Why facilities are not ready
- No objective outcome measurement infrastructure
- Inconsistent documentation (doctor says X, nurse says Y, AMA prediction not surfaced)
- No post-discharge data — they don't know who relapsed, who's sober, who's in care elsewhere
- Fragmented EMR data — no longitudinal view across episodes

### How huml fits
| Payer requirement | huml capability |
|---|---|
| Objective outcome data | Biometric trends, voice biomarker scores, PHQ-9/GAD-7 series |
| Longitudinal view | Cross-episode identity (once [the boundary problem](../design/episode-of-care-boundary) is solved) |
| Defensible against denial | Biometric data is not refutable the way narrative is |
| Post-discharge tracking | [Huml Connect](../product/huml-connect) + alumni/family layer |
| Documentation consistency | Daily reports + AMA-prediction outputs become the source-of-truth narrative |

### The CMS/Medicaid path
Rachel is working on RPM (Remote Patient Monitoring) CPT-code expansion to cover behavioral-health monitoring — currently RPM is reimbursable for chronic diseases (glucose monitors, etc.) but not for SUD/mental-health wearables. If this passes (early signals suggest a federal statute around HHS/CMS may move this year), Medicaid follows commercial within ~12 months, opening a massive reimbursable post-discharge market.

### The Optum signal
The CEO of Optum (a huml investor) explicitly told Rachel: outcome measurement is the #1 problem in transitioning to value-based care. Optum wants to reward high-performing facilities with better in-network rates *if* they can identify them with objective data. huml has a path to becoming the certifier-of-quality across the in-network facility ecosystem.

## huml Relevance
- **Repositions huml's commercial story** from FFS-UR-days to value-based-readiness — much larger TAM
- **Justifies the data-platform investment** even when individual customers can't articulate near-term ROI
- **Aligns with [post-discharge positioning](../design/post-discharge-positioning)** — value-based contracts span episodes, so post-discharge data becomes essential
- **Creates a content/marketing opportunity** (Mike's note in the All-Team meeting): publish thought leadership *now* on value-based-care biometric infrastructure so huml is the SEO/Google authority when operators start searching in 12–18 months

## Related Pages
- [Huml × Community Clinic Pitch](../research/huml-community-clinic-pitch-2026-04)
- [Reframing Huml as Post-Discharge Layer](../design/post-discharge-positioning)
- [Episode-of-Care Boundary](../design/episode-of-care-boundary)
- [AMA Prediction Algorithm](../product/ama-prediction)
- [Hummel Score](../product/hummel-score)
- [PHQ-9 & GAD-7 Validated Assessments](phq9-gad7-assessments)
- [Kipu Conference 2026](../research/kipu-conference-2026-04)
