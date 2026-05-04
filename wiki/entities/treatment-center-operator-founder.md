---
type: user-role
tags: [operator, founder, buyer, treatment-center, multi-site, dashboard-admin]
sources: ["Call with Emotion (Jason / Emotion Wellness), Mar 5 2025", "Kipu/Erissa customer feedback Apr 2026"]
last-updated: 2025-03-05
---

# Treatment Center Operator / Founder

## Summary
The operator-founder is the owner-operator of a small-to-mid-sized SUD treatment business (1–5 facilities, PHP/IOP/OP, 60–80 census per site). They wear multiple hats — clinical director, P&L owner, compliance officer, and (often reluctantly) dashboard admin. They are typically not the [Medical Director](./medical-director); they are the *business* owner who hires the medical director.

Unlike the Medical Director persona (clinical buyer focused on outcomes), the operator-founder buys for **compliance, census/P&L, and operational simplicity**. They are scaling-minded, cost-sensitive, and stack-fatigued. Jason at Emotion Wellness is the canonical example: 1 facility today, 2nd opening June 2025, projecting to 100 centers, currently "wildly out of compliance in a lot of areas" while preparing for state inspection.

## Details

### Profile
- **Title**: Founder / CEO / Owner-Operator. Sometimes also clinical-director if licensed.
- **Background**: Often has lived-experience or clinical roots (Jason has clinical training; many operators are themselves in long-term recovery).
- **Tech literacy**: Self-described "tech idiot" — comfortable with iPhone-level UX, not with multi-tab dashboards. Wants "Amazon one-click" simplicity.
- **Time scarcity**: Will not hunt through filters. If insight requires >2 clicks, it doesn't get used.

### Jobs-to-be-done (in order of stated priority)
1. **Pass state inspection / Joint Commission audit** — assessments documented for every patient, every required cadence.
2. **See census at a glance** — who's enrolled, who's wearing the device, who's not completing assessments, every morning.
3. **Run a multi-site business** — same answers across N facilities without N dashboards.
4. **Identify "problem children"** — patients to intervene on this week.
5. **Prove outcomes** — for marketing, for payer contracts ([Value-Based Care Transition](../concepts/value-based-care-transition)), and for personal pride.
6. **Reduce stack count** — every additional SaaS tool is a tax. They will replace tools, not add them.

### Stack reality (Emotion Wellness example)
- EMR: Written
- Biometric/assessment: Pretaa/Huml
- Social/community: Circle (non-HIPAA, $thousands/yr)
- SMS/comms: Tracking-metrics tool
- Modality logging: home-grown QR codes
- *Plus* state-required reporting, billing, CRM, payroll...

Direct quote: *"there's nine fucking thousand things you have to have to have your ecosystem."*

### Buying behavior
- **Pre-existing relationship** matters disproportionately. Jason knew Robby (CEO) and Eliza personally; this bought patience through multiple product hiccups. See [Sister Story as Trust Anchor](../design/sister-story-trust-anchor).
- **Compliance is non-negotiable**; outcomes are *also* important but state-inspection deadlines drive immediate buying.
- **Will decline ancillary revenue (rev-share)** if it complicates patient experience: *"I'm more interested in the client just getting it for cheap."*
- **Adopts in waves** — relaunches are costly; clients tune out after multiple re-issues. Sequencing matters.

### Psychological pattern
- Future-projecting at all times: every feature ask is framed against "what happens when I'm at 30 facilities, 60 patients each."
- Inquisitive but impatient — wants to learn the system, but only because they don't trust anyone else to do it right.
- Carries the brand emotionally — long-tenured customers become free advocates and beta-testers (Jason ran multiple ring relaunches without churning).

## huml Relevance
This persona is **Huml's primary economic buyer** in the multi-site SMB treatment-center segment — distinct from the [Medical Director](./medical-director) (clinical buyer) and the [Case Manager](./case-manager) / [Recovery Coach](./recovery-coach) (daily user). Product decisions should optimize for:

- **Glanceable census + compliance dashboard** as the home screen, not a tab.
- **Multi-facility roll-up view** — single login, all sites, filter down.
- **Audit/export reports** mapped to state and Joint Commission requirements.
- **Decoupling assessments from hardware** so adolescent programs, ring-pause windows, and OP/alumni cadences all work.
- **Sales narrative** that leads with compliance + census protection, with biometrics & relapse prediction as the differentiator. See [B2B Treatment Center Sales](../design/b2b-treatment-center-sales).
- **Relationship investment** — the sister-story / personal-trust dimension is real currency in this segment.

The operator-founder is also the most natural channel into adjacent product lines — Jason is already extending into TRT/peptides and a private-practice line, and signals willingness to use Huml across both. Multi-product cross-sell starts with this persona.

## Related Pages
- [Medical Director / Program Director](./medical-director) — the clinical counterpart; often a hired role under the operator-founder
- [Case Manager](./case-manager) — the daily dashboard user the operator-founder will delegate to once it works
- [Residential Care Staff (Ops Lead)](./residential-care-staff) — the operations-side counterpart in residential settings
- [Family / Loved-One](./family-loved-one) — different buyer for the [Huml Connect](../product/huml-connect) line
- [Emotion Wellness Training Call](../research/emotion-wellness-training-call-2025-03) — primary source for this persona
- [B2B Treatment Center Sales](../design/b2b-treatment-center-sales) — sales motion that targets this persona
- [Customer Pain Points — Treatment Center](../design/customer-pain-points-treatment-center) — pain catalog from this persona's POV
