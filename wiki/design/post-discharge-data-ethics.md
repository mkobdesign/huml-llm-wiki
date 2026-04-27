---
type: design-insight
tags: [ethics, privacy, phi, post-discharge, consent, alumni]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Post-Discharge Data Ethics

## Summary
When asked whether Alter's alumni coordinator might benefit from continued access to biometric signals after discharge, Tracy's immediate reaction was that it "seems wrong" — the client is no longer in their care, and continuing to access PHI crosses an ethical line in her professional judgment (5 years in the industry). This is a consequential design constraint for Huml's planned patient mobile app and any post-discharge continuity feature: the facility-side assumption of "we keep watching" is not compatible with how frontline clinicians think about the care relationship.

## Details

### What the constraint looks like in practice
- **Consent model resets at discharge.** A fresh, explicit, revocable consent is required for any post-discharge data sharing back to the facility.
- **Default ownership flips to the patient.** Post-discharge, the patient is the primary audience and controller of their own data. The mobile app is for them, not for the facility.
- **Facility visibility is opt-in and narrow.** If a discharged client wants their alumni coordinator to see trends (say, for a monthly group therapy context), that's a specific, patient-initiated sharing action — not a default view.
- **Family sharing is a separate consent.** The "family can stay aware of well-being" idea must also be patient-initiated and granular (what they see, when, ability to revoke).

### What this rules in
- A patient-owned mobile app with full biometric history.
- Patient-driven sharing ("share this report with my alumni coordinator" / "share this week's sleep with Mom").
- Aggregate, de-identified outcome analytics to the facility for program evaluation.
- Return-to-care pathway: if the patient calls the facility back in, re-enrollment re-establishes clinical access.

### What this rules out (as defaults)
- Alumni coordinator dashboards that show individual discharged patients' live biometrics.
- Facility-initiated alerts on discharged patients' data.
- "Silent" continuation of the inpatient monitoring model after discharge.

### Research implications
Tracy deferred the question of whether the alumni coordinator (Brandy) should be interviewed, wanting to work through privacy considerations first. This is itself a finding: even *asking* a discharged client's care relationship about their data is treated with caution internally. Research with alumni staff should be scoped around *what support would help them* without presuming data access.

## huml Relevance
This constraint reshapes the mobile app value proposition. The app cannot be framed (internally or to facilities) as "extending facility surveillance into the community." It must be framed as **the patient's own tool**, where any facility visibility is a feature the patient grants. Getting this wrong risks (a) facility partners refusing to endorse the app, (b) patients refusing to install it out of surveillance concerns that the inpatient population already voices, and (c) regulatory exposure.

Practical design moves:
- Consent flows at discharge that are clear, timed, and revocable from the app.
- A visible "who can see what" panel in the patient app, always.
- Separate data pipelines for inpatient vs. post-discharge so there is no accidental facility read-through.
- If the facility wants outcomes reporting, aggregate-only by default; any individual-level post-discharge view requires a specific re-consent artifact.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source
- [Discharge Transition](../concepts/discharge-transition) — clinical context
- [Residential Care Staff](../entities/residential-care-staff) — professional norms informing the constraint
