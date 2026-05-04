---
type: clinical-concept
tags: [post-discharge, relapse-prediction, continuum-of-care, peer-recovery, time-window]
sources: ["sources/Community Clinic - Huml Peer Recovery.pptx-1.pdf", "Brower & Perron — Sleep Disturbance as a Universal Risk Factor for Relapse"]
last-updated: 2026-04-01
---

# Post-Discharge 90-Day Window

## Summary
The 90 days after a patient is discharged from residential or inpatient SUD treatment is the **highest-risk period for relapse**. Huml's April 2026 pitch deck cites 85% of SUD treatment patients relapse, with the 90-day post-discharge window as the peak-risk corridor. This window is also where conventional care goes nearly silent: scheduled outreach happens at 30, 60, 90 days, only when the patient picks up. Self-report is unreliable (patients in early relapse minimize, lie, or genuinely lack insight). The combination — high risk + thin contact + low signal — is huml's primary commercial wedge.

## Details

### Why this window is so risky
- **Loss of structure**: Residential treatment imposes circadian regularity, accountability, and abstinence-supporting environment. Discharge removes all three at once.
- **Trigger re-exposure**: Patients return to home environments with cues, social ties, and stressors associated with prior use.
- **Tolerance reset → overdose risk**: Especially for opioids, post-treatment tolerance is reduced; a relapse dose at prior usage levels is disproportionately likely to be fatal.
- **Sleep disruption** post-discharge is a documented universal relapse risk factor (Brower & Perron).
- **Care relationships attenuate**: The intensive multi-disciplinary team that surrounded the patient in residential is replaced by, at best, weekly outpatient + a recovery coach.

### The current standard-of-care gap
- Outreach is **scheduled, not signal-driven**: 30 / 60 / 90-day call-backs.
- Outreach **requires patient response**: if they don't pick up, the touchpoint is lost.
- Outreach is **uniform**: the coach calling at day 30 doesn't know whether *this* patient is having a hard week.

### What huml proposes for this window
- Continuous passive biometric monitoring (HR, HRV, sleep, steps, stress, skin temp, voice, GPS).
- Personalized baselines so deviation is the alert trigger, not absolute thresholds.
- Coach dashboard ranks caseload by who-needs-help-today.
- **Targeted outreach replaces scheduled outreach** — call when the data says to call.

## huml Relevance
This is the temporal frame huml's go-to-market story is being rebuilt around (see [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning)). Several product implications:
- **Wear compliance is a product problem, not a patient problem**: if the watch is the only signal during the 90-day window, charging gaps and non-wear are catastrophic. See [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction).
- **Day 0 of the window is the discharge transition** — the handoff design from residential staff to the post-discharge coach is the riskiest UX moment. See [Discharge Transition](discharge-transition).
- **Data ownership / consent is unstable across this window**: who is allowed to see what after the patient leaves the facility? See [Post-Discharge Data Ethics](../design/post-discharge-data-ethics).
- **Wellness score and daily report cadence** must be calibrated to this window — frequent enough to catch deterioration, not so frequent that patients disengage.

## Related Pages
- [Discharge Transition](discharge-transition) — the entry point into this window
- [Self-Report Insufficiency](self-report-insufficiency) — why passive monitoring matters here specifically
- [Recovery Coach](../entities/recovery-coach) — the primary human contact during this window
- [Reframing Huml as a Post-Discharge Monitoring Layer](../design/post-discharge-positioning) — strategic framing around this window
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — consent and access constraints during this window
- [FQHC Deployment Context](fqhc-deployment-context) — the buyer most aligned with owning this window
