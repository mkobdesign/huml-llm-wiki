---
type: product-surface
tags: [integration, emr, kipu, reports, identity]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Kipu Integration

## Summary
Huml integrates into Kipu — the EMR used by Alter — as a tab inside the client chart. This is the primary surface where care staff and clinicians actually look at Huml data in their workflow; standalone Huml dashboards are secondary. The integration surfaces daily reports (sleep, heart rate, steps, skin temp, SpO2, mood/voice biomarkers) inside each client's Kipu record and is the main mechanism staff use to "show clients their data" during sessions.

The integration is praised for its simplicity ("there's just a Huml tab in Kipu, it's great") but has material reliability gaps around identity continuity, census sync across facility locations, and metrics that render as "not enough data" despite adequate wear.

## Details

### What works
- Tab-in-chart placement — in-context, no extra login, readable during sessions with clients.
- Report pull is fast enough to use as a live visual aid with clients.

### Known issues (from Tracy interview)

**1. Intra-org transfer breaks identity continuity.**
Alter runs six houses across two metro locations. IRT clients commonly step down from a San Diego or San Juan intensive residential to a lower-acuity house. Kipu discharges them from the origin location and issues a **new MRN** at the destination, but **name, DOB, and email remain identical**. Huml appears to key off MRN, so:
- The client remains paired to their old watch record.
- They fail to appear in the new house's Huml census.
- Manual "sync with Kipu" retries don't resolve it.
- Escalation path today is email to the Huml CSM.

**2. "Not enough data" on temperature and SpO2.**
Even after 8+ hours of wear, skin temperature and blood oxygen tiles render "not enough data" on the daily report. Clients see this during report review and ask "why isn't this there?" — which damages trust in the entire report.

**3. Unpair-on-discharge is manual.**
Ops staff have to remember to unpair watches from discharged clients; there is no auto-unpair tied to Kipu discharge events.

### Implied requirements
- **Stable identity across MRNs.** Use a composite key (name + DOB + email, or an explicit org-level patient ID) to follow clients through internal transfers.
- **Location/census awareness.** A client's current house should come from the most recent active Kipu admission, not from the MRN their watch was first paired under.
- **Auto-pair on intake, auto-unpair on discharge.** Tracy's explicit wish: "It'd be cool if Kipu automatically paired the watch."
- **Explicit data-availability states.** Instead of "not enough data," show *why* — not worn long enough during the measurement window, sensor contact issue, etc.

## huml Relevance
Kipu is the de-facto primary surface at Alter and likely at other Kipu-using facilities. Any Huml dashboard work that doesn't also improve the Kipu tab experience will underperform. The identity-continuity bug is especially high-impact: it silently loses data for the exact population (IRT step-down) where longitudinal tracking across the care continuum matters most.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source
- [Residential Care Staff](../entities/residential-care-staff) — primary user of this surface
- [Anomaly Email Alerts](./anomaly-email-alerts) — sibling surface, parallel noise problem
- [Discharge Transition](../concepts/discharge-transition) — where identity continuity matters most
