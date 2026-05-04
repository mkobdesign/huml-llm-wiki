---
type: signal
tags: [gps, geolocation, geofence, routine, location, meeting-attendance, surveillance-tension]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf"]
last-updated: 2026-04-01
---

# GPS / Geolocation

## Summary
GPS / geolocation is a behavioral signal captured on the Samsung Galaxy Watch (and via paired smartphone, where present). It supports three distinct use cases in huml: (1) **routine modeling** — learning a patient's typical home / work / recovery-meeting locations and detecting deviation; (2) **geofencing alerts** — explicit notifications when a patient enters or leaves a defined area; and (3) **meeting attendance verification** — confirming the patient was at an NA/AA meeting, MAT clinic, or IOP appointment. Listed in the Apr 2026 Community Clinic pitch as "GPS tracking in and out of facilities" with geofencing alerts on the coach dashboard.

## Details

### What's captured
- Periodic GPS fixes from the watch.
- Possibly enriched with paired-phone location when available.
- Aggregated into a routine model: home, work, meeting locations, frequent destinations.

### Use cases
- **Routine deviation**: patient who normally leaves home at 8am for work is detected leaving at 2am — flagged.
- **Geofence entry/exit**: alerts when patient enters a flagged location (e.g., a previous use environment) or exits a sober-living facility unexpectedly.
- **Meeting attendance**: dashboard verifies that the patient was at the meeting location during the meeting time.
- **Safety / overdose response**: in extreme cases, last-known location available to coach or family.

### Why this matters in SUD
- Behavioral routine changes precede many relapses; location is one of the cleanest behavioral signals.
- Self-reported meeting attendance is unreliable; objective verification removes a major minimization vector.
- Patients in sober living or court-mandated programs may have explicit location requirements.

## Clinical Significance in Recovery
Location patterns reflect both the *structure* and the *content* of recovery:
- **Loss of structure** (no morning routine, erratic departure times) often appears in location data days before clinical signs.
- **Trigger re-exposure** (returning to a former dealer's neighborhood, a bar, an ex-partner's address) is a high-priority signal for coach outreach.
- **Isolation** — staying home for days, no recovery-meeting attendance, no work — is itself a relapse predictor.

## Baseline & Anomaly Detection Notes
- Personalized baseline: which locations are "normal" must be learned per patient over the first 1-2 weeks.
- Geofences are **patient-specific configurations**, set with the patient's consent and the coach's input.
- Detection thresholds need to balance false-positive rate (a missed bus, a new job) against missed-detection cost (relapse precursor).
- Sleep-hour location anomalies (out of home between 1am-5am) are higher-signal than daytime anomalies.

## huml Relevance
GPS introduces the **most acute surveillance/coercion tension** in huml's signal portfolio. Design implications:

- **Patient-set geofences are coercion-resistant; coach-set geofences may not be.** A geofence the patient configures with their coach ("alert me if I'm near my old neighborhood after dark") is a self-binding tool. A geofence set without patient awareness is surveillance.
- **Consent must be explicit and re-confirmed at the discharge transition.** In-facility location tracking has a different ethical footing than community tracking. See [Post-Discharge Data Ethics](../design/post-discharge-data-ethics).
- **Family vs. coach vs. clinician access tiers** must be designed carefully. Family wanting GPS visibility on an adult patient is a common request and a common ethical hazard.
- **Meeting attendance verification is dual-use**: it can validate the patient's effort to a skeptical coach (positive frame) or it can be punitive evidence in a probation context (negative frame). UX framing matters.
- **Location data is uniquely re-identifiable** — even one or two GPS points can identify a person. Storage, retention, and access design must reflect this.

## Related Pages
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — surveillance/coercion tension
- [Recovery Coach](../entities/recovery-coach) — primary consumer of geofence alerts
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — when this signal is most active
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — how to triage location anomalies vs. biometric anomalies
- [Huml × Community Clinic Pitch (Apr 2026)](../research/huml-community-clinic-pitch-2026-04) — source where geofencing is featured
