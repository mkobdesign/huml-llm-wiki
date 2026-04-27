---
type: user-role
tags: [user-role, operations, alter, frontline]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Residential Care Staff (Ops Lead)

## Summary
Residential care staff (exemplar: Tracy at Alter) are the non-clinical operational backbone of a residential SUD facility. They pair Huml watches to incoming clients, supervise the charging routine (typically at morning meds and at dinner), hand reports to clinicians, and troubleshoot Huml↔[Kipu](../product/kipu-integration) issues before escalating to Huml support. They are **not** decision-makers on clinical care plans, and they do not read per-client anomaly alerts. They are, however, the person who determines whether Huml actually gets worn in the house.

This role is distinct from clinicians (therapists, utilization review) and from alumni coordinators. Designing for this role well is what makes adoption possible; designing only for clinicians will produce a product no one puts on the client's wrist.

## Details

### Responsibilities observed
- Pair watches to new intakes; unpair at discharge.
- Run the charging routine twice daily; remind clients to re-don after charging.
- Pull reports in Kipu and show them to clients in sessions (reality-testing, rapport).
- Troubleshoot when a client transfers between houses and Huml doesn't follow.
- Act as the escalation funnel to the Huml CSM ("I just email Jenna").
- Conduct first-run demos to get clients excited about the watch.

### What they care about
- **Minimal daily overhead.** They already manage 30+ clients and "a thousand emails."
- **Things that just work** — especially pairing, sync, and the demo moment.
- **Respecting client rights.** "I'm not going to force a single client to do anything they don't want to." Consent is non-negotiable.
- **Making clinicians' lives easier**, not doing clinicians' jobs.

### What they don't care about (or actively reject)
- Per-client real-time anomaly emails — filtered to trash within a week.
- Driving care decisions from biometric data — "that'll be a good question for our clinicians."
- Post-discharge access to client data — sees it as ethically wrong.

### Mental model
Ops staff see Huml as *infrastructure* that should be invisible when working and loud only when an operational thing is broken (watch not paired, client not in census, charging not happening). They do **not** see themselves as consumers of clinical signal.

## huml Relevance
- **Primary target for the care-team dashboard's operational layer.** Fleet-health views (which watches are paired, which are charging, which clients are missing from census) should be surfaced to this role.
- **Wrong target for clinical anomaly routing.** Anomaly alerts should route to the client's assigned clinician, not to the ops lead's inbox.
- **Gatekeeper for adoption.** If the pairing/demo/charging flows are painful for this role, wear rates collapse and the rest of the product has nothing to analyze.
- **Trusted voice with clients.** Ops staff are present, daily, and in the client's routine. Their ability to demo the watch confidently is a leverage point — a broken first-run experience (check-in not appearing) directly suppresses adoption.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary source for this profile
- [Kipu Integration](../product/kipu-integration) — their main interface to Huml data
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — mis-routed to this role today
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — a problem they carry
