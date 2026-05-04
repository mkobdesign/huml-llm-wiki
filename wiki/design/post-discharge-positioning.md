---
type: design-insight
tags: [positioning, strategy, post-discharge, fqhc, peer-recovery, value-proposition]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf"]
last-updated: 2026-04-01
---

# Reframing Huml as a Post-Discharge Monitoring Layer

## Summary
The April 2026 Community Clinic pitch deck represents a strategic repositioning: huml is being sold less as an *in-facility* clinical tool and more as the *post-discharge / continuum-of-care* monitoring layer that follows the patient out of treatment and into community-based or FQHC settings. The patient stays connected after discharge; the wearable continues collecting; a recovery coach uses the dashboard as the primary navigation. This shift sharpens huml's value claim (predictability during the 90-day relapse window, where standard care is thinnest) and changes the design problem (coach dashboard, mobile-first, low-friction billing).

## Details

### What changed
Earlier huml deployments (per [Tracy interview](../research/tracy-alter-interview-2025-04) and [Residential Care Staff](../entities/residential-care-staff) page) placed the platform inside the residential facility — staff-managed devices, clinician-consumed reports, [Kipu integration](../product/kipu-integration) for in-facility EMR. Discharge was effectively the end of huml's relationship with the patient, with [Post-Discharge Data Ethics](post-discharge-data-ethics) treating post-discharge data as a constraint to design *around*.

The Apr 2026 deck inverts this: post-discharge isn't the end of the contract, it's the *core* of the contract. The pilot explicitly says "patient stays connected post-discharge, ensuring continuity of support and ongoing revenue."

### Why this framing is stronger
1. **The risk concentration is post-discharge** ([90-day window](../concepts/post-discharge-90-day-window)), not in-facility, where the patient is supervised, abstinent, and regulated.
2. **The standard-of-care gap is post-discharge** — in-facility patients already have constant clinical contact; post-discharge patients have monthly calls.
3. **The case studies in the deck are discharge-adjacent** (Pathways: "days before discharge"; Sunflower: "day a client was set to leave"), explicitly demonstrating value at the transition, not in steady-state residential.
4. **The payer story works better post-discharge**: RTM and peer-support codes are billable longitudinally; in-facility monitoring is bundled into per-diem rates and adds no marginal revenue to the facility.
5. **The competitive positioning is cleaner**: in-facility, huml competes with clinician attention; post-discharge, huml competes with *nothing* — the alternative is silence.

### What this means for product design
- **Coach dashboard, not clinician dashboard**, is the primary surface. See [Recovery Coach](../entities/recovery-coach).
- **Mobile-first**, because coaches are not desk-bound.
- **Billing-aware artifacts**: every coach contact must produce a billable note; daily wellness reports must map to RTM CPT requirements.
- **Trust transition design**: the moment of discharge is a UX moment — handoff from facility staff to community coach, possibly with a change of who can see what data. See [Post-Discharge Data Ethics](post-discharge-data-ethics).
- **Wear compliance is existential**: in-facility, staff can chase non-wear; post-discharge, the patient is the only one who can put the watch on. See [Watch Battery & Compliance Friction](watch-battery-compliance-friction).
- **The watch must be standalone-capable** (no smartphone required), per the pilot's explicit configuration. This is a UX/engineering investment, not a feature flag.

### What this means for narrative and copy
- Lead with the 90-day relapse window stat and the gap-in-care framing.
- Lead case studies with the *contradicting-self-report* moment, not the technical anomaly. The story is "patient said fine, data said no" — see [Self-Report Insufficiency](../concepts/self-report-insufficiency).
- De-emphasize the in-facility setup story (which is operationally heavy and a buyer-objection magnet).

## huml Relevance
This is a positioning insight that should propagate to:
- All marketing collateral and pilot scoping documents.
- Roadmap prioritization: features that serve the post-discharge case (geofencing, standalone watch, mobile coach UX, RTM-friendly reporting) should outrank features that only serve in-facility ops.
- Hiring and partnerships: FQHC and Medicaid expertise become more relevant than residential-SUD-facility relationships.

Open tensions:
- The 17+ existing partner facilities are mostly residential. Does the repositioning *replace* or *layer onto* that base?
- Discharge-day handoff UX is undesigned today.
- Patient-side consent and ongoing-payer relationships across the residential→community boundary are unresolved (see [Post-Discharge Data Ethics](post-discharge-data-ethics)).

## Related Pages
- [Huml × Community Clinic Pitch (Apr 2026)](../research/huml-community-clinic-pitch-2026-04) — source artifact for this insight
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — the temporal anchor
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — the new buyer context
- [Recovery Coach](../entities/recovery-coach) — the new primary user
- [Post-Discharge Data Ethics](post-discharge-data-ethics) — the constraint this repositioning intensifies
- [Discharge Transition](../concepts/discharge-transition) — the handoff UX moment
- [Self-Report Insufficiency](../concepts/self-report-insufficiency) — the load-bearing claim of the new positioning
