---
type: research-finding
tags: [onboarding, training, lumina, customer, california, residential, dashboard-feedback]
sources: ["Lumina onboarding training Apr 27, 2026"]
last-updated: 2026-05-02
---

# Lumina Recovery Onboarding Training — April 27, 2026

## Summary
First formal training session for Lumina Recovery, a multi-facility CA residential operator. Three facilities included in initial training: Healing Treatment Center, Shadow Hills Recovery, SV Recovery. Four watches paired at session start, with one (Alan Marchwinsky) actively transmitting at 4% battery. Mike O'Brien attended as observer; Jenna Cooper led training. Surfaced multiple real implementation-time pain points and feature requests, plus confirmed a UI bug in the Events filter.

## Methodology
- 60 min Zoom training session
- Attendees: Jenna (Huml), Amanda (Lumina), Kylie (Lumina assistant administrator over 3 detox/residential locations), Edrick (Lumina, over Shadow + Healing), Zach (joined late), Mike O'Brien (observer)
- Walked through dashboard, settings, watch-pairing, voice biomarker schedule, geofencing, assessments

## Key Findings

### 1. Email uniqueness is a recurring blocker
Lumina (like other operators) has many clients without unique email addresses, blocking Kipu→huml sync. Workaround: single generic facility email (`lumina.recovery@gmail.com`) with `+firstname.lastname` suffix per client. Routes to one inbox, but creates unique addresses huml can use. **This is a systemic issue and should become a productized identity-layer feature, not a workaround.**

### 2. Real-time alert delivery is inadequate
Multiple repeated questions from Lumina staff: "how do we get notified in real time?" Current implementation: email-only alerts. Concerns:
- Email is not real-time enough for client-safety scenarios
- Multiple staff want shared/group alert routing (nurses, techs, on-call)
- Want a dedicated tech/on-call email or phone channel
- No mobile app for clinicians to receive alerts

Jenna's commitment: investigate setting up a tech-email profile that all alerts route to, and look into off-body-watch alert (currently exists for 30+ min off body without charging, but not surfaced clearly).

### 3. Voice biomarker scheduling configured for Healing
Set to Wednesdays 8:30 AM with prompt "How did you sleep?" Choice of 8:30 timed to morning meds. Discussion of cadence flexibility (multiple per week, after-meals, etc.) — Jenna recommended starting with weekly and adjusting.

### 4. Sensory and trust resistance from clients
- Some clients have sensory issues (autism spectrum) — band material is a problem
- Some are paranoid about being tracked / data going somewhere
- Some specifically reject voice recording
- Lumina staff: "we won't force a single client to do anything they don't want to"
- Workaround mentioned by Jenna: at another facility, a therapist demonstrated voice biomarker by saying "nasty words" to the watch and showing the report still came back "good mood" — proving the system isn't capturing speech content

### 5. Battery is a daily compliance problem
- Watches charging 2x/day at Lumina
- Clients forget to put back on after charge
- Sleep data depends on overnight wear → must charge before bed
- Recurring task on staff

### 6. Episode-of-care continuity gap, again
Lumina has 6 facilities; clients move between them. Same pattern Tracy reported at Alter: when client moves between houses, watch pairing breaks, data flows to closed-out chart, new house can't see the client. Confirmed [episode-of-care boundary problem](../design/episode-of-care-boundary) is universal across multi-facility operators.

### 7. Tablet for assessments — interest confirmed
Lumina currently using laminated paper sheets. Wants tablets so clients self-administer assessments via watch buzz → walk to tablet → enter DOB + identifier → complete → uploads to huml + flows to Kipu. **Universal request across operators**.

### 8. Events filter bug confirmed live
During training, Amanda demonstrated that the Events page auto-filters to in-census patients but excludes the patient currently wearing the watch (Alan). Filter date is also stale (week ago). This is a reproducible bug — fixed task.

### 9. Conditional alert routing requested
Kylie's framing: "we want some sort of device for our support staff that gets the alerts in real time during overnight observation rounds." Different from clinician dashboard access. Patient-safety alert tier needs distinct routing.

## Limitations
- Early-deployment data — only 4 watches active, ~1 month live
- Single onboarding session, not longitudinal
- No patient direct feedback yet (patients haven't seen the dashboard)
- Some staff joined late (Zach), so feedback isn't full-team

## huml Action Implications
1. **Productize the email-uniqueness workaround** as an identity-layer feature in huml's data model (don't make customers manually manage email collisions)
2. **Real-time alert routing redesign** — see [Anomaly Email Alerts](../product/anomaly-email-alerts) for the broader pattern; needs:
   - Conditional alert tiers (Watch / Reach Out / Crisis matching [Tiered Escalation Pathways](../design/tiered-escalation-pathways))
   - Group alert routing (multiple recipients, on-call rotations)
   - Channel choice (email / SMS / push / phone)
   - Tech-email profile for facility-wide consolidation
3. **Fix Events page filter bug** — auto-filter excluding wearing patients + stale date
4. **Off-body alert** — add or surface more clearly
5. **Tablet productization** for assessments — universal request, ship a paved-road version
6. **Episode-of-care identity stitching** — confirmed cross-customer; high priority
7. **Mobile app for clinician alerts** — tech-email is a stopgap; clinician-facing companion app likely needed within 12 months

## Related Pages
- [Tracy Alter Interview Apr 2025](tracy-alter-interview-2025-04) — same pain points
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — alert system design
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — alert routing model
- [Episode-of-Care Boundary](../design/episode-of-care-boundary) — multi-house identity problem
- [Voice Check-in](../product/voice-check-in) — biomarker scheduling UX
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction)
