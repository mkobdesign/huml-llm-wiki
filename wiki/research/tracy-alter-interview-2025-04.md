---
type: research-finding
tags: [primary-research, interview, care-staff, alter, kipu, compliance, alerts]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Tracy Interview — Alter Residential Care Staff (Apr 2025)

## Summary
Tracy is operational care staff at Alter, a residential SUD treatment provider running six houses across San Diego and San Juan locations, including an IRT (intensive residential treatment) program. She is the primary person responsible for pairing Huml watches to clients, supervising charging, and handing reports back to clinicians and clients. She is not a clinician and does not drive clinical decisions, but she is the frontline operator who determines whether Huml actually gets worn and whether data flows correctly into [Kipu](../product/kipu-integration). Her feedback is a strong signal for operational UX friction and adoption barriers.

Key themes: (1) clinicians love the reports as a *grounding/reality-testing* artifact but not yet as a decision tool; (2) battery life and charging logistics are the #1 compliance barrier; (3) Kipu↔Huml identity/location sync breaks when clients move between houses; (4) the anomaly-email alert stream is so noisy she filters it to trash; (5) the mood/voice biomarker is the least trusted output; (6) post-discharge monitoring raises strong ethical concerns for her.

## Methodology
Semi-structured ~30 minute remote interview conducted by Huml UX lead as beginner's-mind discovery ahead of a team meeting with Alter clinicians. Single participant, operational role. No recording analysis beyond transcript. Not generalizable to clinicians or patients — reflects one facility's ops lead.

## Key Findings

### What works
- **Reports are the hero artifact.** Tracy likes the visual reports, especially *sleep* and *heart rate*, and values being able to pull them up in Kipu and show them to clients directly.
- **Kipu sync (when it works) is a major win.** Huml appears as a tab inside Kipu; she calls this "great."
- **Pairing is easy.** Tracy pairs watches across all six houses and says it's "super easy."
- **Reality-testing use case.** Sleep data is used to gently confront clients who report they're not sleeping — not to drive care plans, but to "contribute to client care" via shared ground truth.

### What doesn't
- **[Mood / voice biomarker](../signals/voice-biomarkers) distrust.** A monotone client consistently reads as "mood down"; Tracy recognizes this as a false signal and has lost trust in the metric. She wants to see *why* a mood score is what it is (the underlying features) — not just the score.
- **Temperature and blood oxygen show "not enough data"** even after 8+ hours of wear. Clients see this and ask "why isn't this there?" — turning the report from a trust-builder into a trust-breaker.
- **[Battery life](../design/watch-battery-compliance-friction) is brutal.** Reported ~8 hours real-world despite Jenna's 16-hour claim. Staff charge watches *twice a day* — at morning meds and at dinner. After charging, clients often don't put the watch back on.
- **Compliance math.** ~70% of clients are willing to wear; ~25–30% refuse outright (sensory issues, paranoia, "don't want to be tracked," mental-health comorbidity). Even among willing wearers, charge cycles create daily gaps.
- **[Kipu location/identity sync](../product/kipu-integration) breaks across house transfers.** When an IRT client steps down from San Diego/San Juan to another house, they get a new MRN but same name/DOB/email; Huml keeps them paired to the old watch and they fail to appear in the new house's census. Tracy's workaround is to hit sync a few times and then email Jenna.
- **[Anomaly email alerts](../product/anomaly-email-alerts) are filtered to trash.** Tracy filtered them after 4–5 days because volume was unmanageable across 36 clients. She believes *clinicians/therapists* should get them per-client, not ops staff, and a *daily digest* (under a different subject line so it doesn't catch her existing filter) would be much more usable.
- **Check-in voice prompt lag.** After pairing, if she assigns a [voice check-in](../product/voice-check-in) for a demo, it doesn't appear on the watch for "quite some time," breaking the first-impression demo.

## huml Relevance
This interview directly shapes roadmap priorities:

1. **Alert system redesign is urgent.** Current per-anomaly email spam is worse than nothing — it has trained the ops lead to filter Huml entirely. See [alert fatigue in recovery monitoring](../design/alert-fatigue).
2. **Role-based routing.** Ops staff need digests and operational signals (is the watch on? charged? paired correctly?). Clinicians need per-client clinical anomalies. The current firehose conflates these.
3. **Charging/compliance is a product problem, not a user problem.** Any design that assumes continuous wear is wrong for this population. Gap-aware baselines, charging reminders tied to routine (meds, meals), and a visible "last worn" indicator in the dashboard are all implied.
4. **Kipu sync must handle intra-org transfers.** Name + DOB + email is a stable enough identity key to follow a client across MRNs; the current MRN-keyed sync loses continuity.
5. **Mood/voice biomarker needs explainability.** Surface the features (pitch, affect, speaking rate) behind the score or risk having the entire report dismissed as unreliable.
6. **Demo moment matters.** First-time check-in latency is costing adoption at the exact moment a client's consent hangs in the balance.
7. **Post-discharge PHI is a live ethics question.** Tracy's gut reaction to accessing discharged clients' biometrics was "that seems wrong" — see [post-discharge data ethics](../design/post-discharge-data-ethics). This must be addressed before the patient mobile app launches.

## Limitations
- Single participant, single facility, operational (not clinical) role.
- Tracy explicitly deferred utilization-review and clinical-decision questions to the clinician meeting at 11am — those answers are missing here.
- Alumni coordinator perspective (Brandy) not yet collected; gated on privacy discussion.
- Patient voice absent — refusal reasons are second-hand.
- Battery figure ("8 hours") is a user perception, not a measurement.

## Related Pages
- [Residential Care Staff](../entities/residential-care-staff) — role profile informed by this interview
- [Kipu Integration](../product/kipu-integration) — identity and sync issues surfaced here
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — current state and redesign hypothesis
- [Voice Check-in](../product/voice-check-in) — first-run latency issue
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — design insight
- [Alert Fatigue](../design/alert-fatigue) — design insight
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — design insight
- [Discharge Transition](../concepts/discharge-transition) — clinical context around the 72-hour pre-discharge window
