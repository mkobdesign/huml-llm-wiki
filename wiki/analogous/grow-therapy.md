---
type: analogous-product
tags: [credentialing, ehr, marketplace, therapist-platform, matching-algorithm]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# Grow Therapy

## Summary
Grow Therapy (founded 2020, NYC) helps independent therapists launch in-network private practices. Bundles credentialing, referrals, billing, RCM, scheduling, and a proprietary EHR with measurement-informed care prompts built into treatment planning. Matching algorithm accounts for availability, specialty, diversity, identity, and care quality. Raised $88M Series C in April 2024 led by Sequoia (after $75M Series B in 2022).

## Details
- Direct competitor to [Headway](../analogous/headway) and SonderMind on the credentialing-marketplace axis.
- Differentiator: deeper EHR + measurement-based-care integration. Treatment plans embed clinical-outcome prompts.
- Acquired investor profile includes athletes (Dak Prescott, Joe Burrow, Jrue/Lauren Holiday) — celebrity-backed reduces stigma marketing.

## UX Patterns Observed
- Matching algorithm as the patient-facing wedge.
- Measurement-informed care prompts as default, not opt-in — every treatment plan has outcome checkpoints.
- Therapist onboarding compresses credentialing from months to weeks.

## What huml Could Borrow / Avoid
- **Borrow:** measurement-informed prompts baked into the workflow rather than as a separate dashboard. huml's analog: the clinician shouldn't have to navigate to a Hummel score page; the score and trend should appear inside the [Kipu](../product/kipu-integration) progress note workflow when the clinician opens the chart. See [EHR Integration Beyond Kipu](../design/ehr-integration-beyond-kipu).
- **Borrow:** the matching-multivariable approach (specialty + diversity + quality). huml's analog: which **coach**, not which therapist, the patient should be paired with — could weight cultural fit, prior outcome with similar patients, response time.
- **Avoid:** not the same business; Grow's core IP is provider-side admin reduction, not patient signal generation.

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [Headway](../analogous/headway) — direct competitor
- [EHR Integration Beyond Kipu](../design/ehr-integration-beyond-kipu) — same workflow-embedding insight
