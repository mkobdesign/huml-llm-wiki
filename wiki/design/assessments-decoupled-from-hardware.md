---
type: design-insight
tags: [assessments, product-architecture, hardware, adolescents, post-discharge, compliance]
sources: ["Call with Emotion (Jason / Emotion Wellness), Mar 5 2025"]
last-updated: 2025-03-05
---

# Assessments Decoupled from Hardware

## Summary
Huml has historically bundled assessments and biometric monitoring as a single product motion: ring goes on, app activates, assessments flow. Customer evidence (Jason at Emotion Wellness, Mar 2025) shows this bundling is wrong — assessments must be a **first-class, hardware-independent product surface**. Operators have at least four well-defined use cases where assessments are needed without a ring: adolescent programs, hardware-pause windows, post-discharge/alumni, and adjacent practice lines (TRT, peptides, longevity, primary care).

Decoupling assessments unlocks all four use cases, provides a soft-landing during hardware transitions (e.g., the April 2025 ring refresh), and lets Huml capture the assessment-compliance buying job — which is the operator's actual #1 pain — without the hardware risk that has historically slowed deployment.

## Details

### Four use cases that require ring-less assessments

1. **Adolescent programs.** Jason: *"the adolescents are not on the rings because they'll fucking chew on them and put them in the butt and do all kinds of weird stuff with them. And I just need to do assessments on them."* Adolescent SUD/MH programs need the same compliance machinery (PHQ-9, GAD-7, PCL-5) without wearables.

2. **Hardware transition windows.** Jason explicitly asked to pause ring distribution for March 2025 (waiting for April hardware refresh) but **continue assessments**. Otherwise: *"we end up with 25 people coming in this month, in March, I'm missing out on those assessments."* Every hardware refresh, recall, or supply-chain hiccup creates this window.

3. **Post-discharge / alumni.** When a patient transitions to OP and declines to keep the ring, the operator still wants longitudinal assessment data — different cadence, possibly a year+ horizon. See [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) and [Huml Connect](../product/huml-connect).

4. **Adjacent practice lines.** Jason is launching a TRT/peptide/longevity private practice and explicitly wants Huml's assessment infrastructure there. The clients are not SUD; the ring is not always indicated; but the assessment + reporting backbone has value. Cross-sell channel.

### What "first-class" means
- Patient onboarding flow works with **app + facility code only** — no ring required, no ring-issuance step gating activation. (Today's flow already supports this; the *narrative* and *defaults* don't.)
- Dashboard treats assessment-only patients as full citizens — they appear in census, [compliance audit reports](./compliance-audit-report), and per-LOC views. They simply have empty biometric panels.
- Pricing/packaging includes an assessments-only tier — lower price, lower friction, easier upsell to full ring later.
- [PHQ-9/GAD-7](../concepts/phq9-gad7-assessments) cadence configuration is per-LOC and per-program (adolescent vs. adult; PHP vs. OP vs. alumni), independent of hardware status.
- [Voice Check-in](../product/voice-check-in) and [Voice Biomarkers](../signals/voice-biomarkers) become the secondary signal layer for ring-less patients — the watch is not the only input.

### Strategic implications
- **De-risks the sales motion**: prospects can pilot assessments-only before committing to hardware logistics, lowering CAC and shortening time-to-first-value. See [Pricing & Unit Economics](../concepts/pricing-unit-economics).
- **Survives hardware churn**: every wearable platform has device transitions. A hardware-independent assessment layer keeps revenue and engagement intact through any refresh.
- **Opens new market segments**: outpatient-only programs, adolescent programs, primary-care SUD treatment, telehealth-only providers — none of which can deploy wearables easily today.
- **Aligns with [Voice-AI Companion](./voice-ai-companion) thesis**: voice + assessments could be a complete product without hardware.

### What to watch
- Risk of cannibalization: assessments-only is cheaper; some prospects who would have bought the full bundle will downgrade. Mitigation: price the bundle so the marginal cost of adding biometrics is small relative to the assessment-only floor.
- Risk of fragmentation: if assessments-only patients live in a different table/flow than ring patients, the [Episode-of-Care Boundary Problem](./episode-of-care-boundary) gets worse. Architecture must keep one patient record.

## huml Relevance
This is both a tactical fix (Jason needed it for March 2025) and a strategic re-architecture. The tactical version unlocks one customer; the strategic version unlocks several segments and de-risks the entire product roadmap from hardware delivery dependencies. It's also the foundation for the [Voice-AI Companion](./voice-ai-companion) play — a software-only Huml that scales independent of Samsung Galaxy Watch availability.

For the [Treatment Center Operator/Founder](../entities/treatment-center-operator-founder) persona specifically, this aligns the product with their **stated** #1 priority (assessment compliance) rather than Huml's preferred narrative (biometric prediction).

## Related Pages
- [Emotion Wellness Training Call](../research/emotion-wellness-training-call-2025-03) — primary source
- [PHQ-9 & GAD-7 Validated Assessments](../concepts/phq9-gad7-assessments) — the content layer
- [Voice Check-in](../product/voice-check-in) and [Voice Biomarkers](../signals/voice-biomarkers) — alternative input layer for ring-less patients
- [Voice-AI Companion](./voice-ai-companion) — strategic extension of this principle
- [Compliance Audit Report](./compliance-audit-report) — the most-requested feature on top of decoupled assessments
- [Treatment Center Operator/Founder](../entities/treatment-center-operator-founder) — persona that needs this
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — alumni cadence use case
- [Huml Connect](../product/huml-connect) — alumni product that depends on this
- [Pricing & Unit Economics](../concepts/pricing-unit-economics) — packaging implications
- [Watch Battery & Compliance Friction](./watch-battery-compliance-friction) — hardware-side failure that this insulates against
