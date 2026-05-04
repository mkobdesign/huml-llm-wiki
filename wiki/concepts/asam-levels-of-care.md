---
type: clinical-concept
tags: [asam, levels-of-care, episode-of-care, regulatory, sud, treatment-continuum]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "Internal interview: Rachel (Apr 17, 2026)"]
last-updated: 2026-05-02
---

# ASAM Levels of Care

## Summary
The American Society of Addiction Medicine (ASAM) Criteria define the standard taxonomy of SUD treatment intensity in the US. Levels run from medically managed inpatient (psych ward, level 4 — huml does not serve) down through residential (level 3, including 3.7 detox and 3.5/3.1 non-medical residential), partial hospitalization (PHP, level 2.5), intensive outpatient (IOP, level 2.1), and outpatient (level 1). Each level dictates required clinical contact frequency, supervision, and what must be documented. ASAM 4th Edition replaced the 3rd Edition (2010–2020) but adoption is uneven across facilities.

For huml, ASAM matters because each transition between levels is a separate **episode of care**, with separate billing, separate authorization, and often a different facility — creating exactly the gaps where biometric continuity and post-discharge monitoring are most valuable.

## Details

### Level mapping
| ASAM Level | Common name | Setting | Typical duration | huml relevance |
|---|---|---|---|---|
| 4 | Medically managed inpatient | Hospital / psych ward | Variable | Out of scope |
| 3.7 | Medically managed residential / detox | Residential w/ medical staff | 7–14 days | Vitals every 2–4h; watch deployed on intake |
| 3.5 | Clinically managed high-intensity residential | Residential | ~30 days | Core inpatient market |
| 3.1 | Clinically managed low-intensity residential | Residential / sober living | 30+ days | Step-down |
| 2.5 | Partial hospitalization (PHP) | Outpatient, 5 days/wk, 8–5 | Weeks–months | LTE watch; assessments via app |
| 2.1 | Intensive outpatient (IOP) | Outpatient, 3 days/wk afternoons | Weeks–months | Highest churn (~60% lost by week 3) |
| 1 | Outpatient | 1x/week or less | Open-ended | Post-discharge / Huml Connect |

### Episode-of-care boundary
Every transition between levels is a **new episode** in Kipu — new medical record number, separate UR authorization, separate billing. Even within the same operator, a client moving from 3.7 detox to 3.1 residential may receive a new MRN. This breaks continuity for biometric data unless huml reconciles identity across episodes (currently a [Kipu Integration](../product/kipu-integration) gap surfaced by [Tracy's Alter feedback](../research/tracy-alter-interview-2025-04)).

### State variation
Each state sets its own minimums for hours/week required at each level. Arkansas, California, Texas, Pennsylvania, Oklahoma, Maryland all have different IOP/PHP definitions, complicating multi-state operators (e.g., Lumina's six CA facilities, Charlie Health's multi-state telehealth IOP).

### The "0.5" gap huml proposes to fill
Rachel and Robby's strategic framing positions huml's post-discharge layer as a de facto new ASAM level — between formal outpatient (1) and unsupported alumni status. Clinically grounded in evidence that **longer time under care correlates with recovery success regardless of intensity**, this "level 0.5" is delivered via passive monitoring + peer recovery coaches, billable in some states via peer-support codes and (eventually) remote patient monitoring CPT codes.

## huml Relevance
- **Product scope**: huml deploys Samsung watches at 3.7/3.5/3.1; transitions to BYOD or purchased Samsung at 2.x and 1.
- **Identity continuity is the core engineering problem**: episode boundaries shatter the longitudinal biometric story huml is built to deliver.
- **UR strategy maps to levels**: residential (3.x) huml drives ~5.6 additional UR-approved days; outpatient ROI is harder to articulate, leading to the alumni/family revenue model.
- **Positioning of Huml Connect**: explicitly framed as creating a new continuity layer ASAM doesn't yet recognize.
- **Hardware decisions follow level**: Samsung locked-down (no LTE) for residential; Samsung LTE for IOP/PHP/OP because clients leave the four walls; BYOD wearable in post-discharge.

## Related Pages
- [Episode of Care Boundary Problem](../design/episode-of-care-boundary) — how level transitions break huml's data continuity
- [Post-Discharge 90-Day Window](post-discharge-90-day-window) — the 0.5 gap huml is targeting
- [Recovery Coach (Peer Support Specialist)](../entities/recovery-coach) — who staffs the 0.5 layer
- [Kipu Integration](../product/kipu-integration) — where MRN-per-episode breaks continuity
- [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning) — strategic reframe
