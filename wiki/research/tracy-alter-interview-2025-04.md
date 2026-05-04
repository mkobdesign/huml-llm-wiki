---
type: research-finding
tags: [interview, alter-residential, operations, residential-care-staff, kipu, pain-points, customer-feedback]
sources: ["Tracy interview transcript Apr 2025", "Tracy follow-up interview Apr 16 2025 (Mike O'Brien / Tfoust)"]
last-updated: 2025-04-16
---

# Tracy Interview — Alter Residential Care Staff (Apr 2025)

## Summary
Tracy is operations staff at Alter Residential Care, a multi-house SUD residential program in Southern California (San Diego + San Juan, six houses including IRT/intensive residential step-down). She is the primary Huml power user on the operations side: she pairs the watches across all six houses, supervises the staff who charge them, hands out reports, and is the main human funnel for Huml-related issues to Jenna (huml VP Implementation). She is *not* a clinician — clinical interpretation is downstream of her.

Across two interviews she validates Huml's core value (Kipu-embedded reports are well-liked, easy to use, easy to pair, sleep + heart rate land with clients, useful as a reality-testing tool against client self-report) and surfaces a consistent set of friction points: battery life forces twice-daily charging, voice-mood scoring lacks face validity for monotone clients and lacks transparency, anomaly emails are too frequent and get filtered to trash, voice check-in has noticeable first-run latency that ruins demos, and Kipu episode/MRN transitions silently break biometric continuity when clients move between houses or step down levels of care. She also draws a firm ethical line on post-discharge data access for facility staff.

## Methodology
Two semi-structured interviews conducted by Mike O'Brien (huml UX lead). First session ~30 min covering general experience and pain points; second session Apr 16 2025, ~30 min, conducted as a pre-meeting before Tracy's standing 11am check-in with Jenna Cooper. Tracy opted in with informed context that the goal is product redesign. Single participant, single facility — directional, not generalizable.

## Key Findings

### What works
- **Kipu integration**: Huml as a tab inside Kipu is "great" — zero-friction context for ops staff who already live in Kipu. See [Kipu Integration](../product/kipu-integration).
- **Reports as client-facing artifact**: Tracy actively pulls reports and shows them to clients. Clients otherwise wonder "where all their data goes." Reports answer that.
- **Sleep and heart rate reports** land well — clients engage with them. Sleep is especially valuable as a reality-testing tool against "swearing up and down they're not sleeping."
- **Pairing flow**: "Super easy to use. Really easy to pair. I have like four people pair watches for all six of our houses." Operationally tractable for a small ops team across multiple sites.
- **Steps tracking** is appreciated as part of the daily summary.

### What doesn't work
- **Mood / voice biomarker score lacks face validity and transparency**. Tracy cites a specific monotone-voiced client whose mood reads as perpetually "down" — "that's just the way she sounds." Tracy wants the *underlying signal* exposed (e.g. "voice was low and droll") so she can sanity-check the score. Current presentation is a black box.
- **Temperature and SpO₂ frequently show "not enough data"** even after 8 hours of wear. Clients see this when reports are pulled up and ask "why isn't this there?" — makes the product look broken regardless of whether the underlying signal is missing for a real reason.
- **Battery — twice-daily charging**: Watches die after ~8 hours despite Jenna's quoted 16-hour spec. Operational ritual: take at morning meds → charge → return; take at dinner → charge → return before sleep. See [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction).
- **Voice check-in latency on first run**: When Tracy pairs a watch and immediately assigns a check-in to demo it to the client, the prompt doesn't appear for "quite some time." Kills the excitement moment of onboarding. See [Voice Check-in](../product/voice-check-in).
- **Anomaly email fatigue**: Tracy filters all anomaly emails to trash after ~4-5 days of trying to keep up. Does not read them. Already gets ~1000 emails/day. "I cannot. I truly did not have the ability to read them, let alone take action on them." Sees them as belonging to *the client's specific therapist*, not to her ops role. See [Alert Fatigue](../design/alert-fatigue).
- **Episode/house transitions break sync**: When clients step down from IRT (San Diego/San Juan) to lower-level houses, they're discharged from the origin location → new MRN → but stay paired to old watch and don't appear in census of new house. Tracy hits "Sync with Kipu" multiple times then emails Jenna. See [Episode-of-Care Boundary Problem](../design/episode-of-care-boundary).
- **Charge-then-don't-rewear gap**: Even compliant clients leave watch on charger and don't put it back on. Drives non-wear gaps; adds reminding to Tracy's task list daily.

### Compliance reality
- **~70-75% of clients willing to wear** the watch. ~25% refuse outright (sensory issues, paranoia/mental-health symptoms, "don't want to be tracked," don't want to talk into the watch). Tracy will *never* force compliance — "client rights we need to respect."
- Of the 70-75% willing wearers, a meaningful subset becomes intermittent due to the charge-cycle gap.
- Net effective wear-time is materially less than the willing-population number.

### Discharge ritual (last ~72 hours)
- Med refills, final therapy session, **"rock-out group"** — staff and peers "tell them lots of warm fuzzy things about them." An emotional capstone.
- Card signed by all staff.
- Goal is leaving on a warm note. See [Discharge Transition](../concepts/discharge-transition).
- After discharge: alumni coordinator (Brandy, single person) runs monthly group therapy sessions. No clinical follow-up unless the client calls back asking to return.

### Post-discharge data ethics
When asked about giving discharged alumni a phone app + watch with their own data + family visibility, Tracy was firm: facility staff seeing PHI of discharged clients "seems wrong to me as somebody that's worked in the industry for five years" — they're not in your care anymore. She's open to *offering it to the alumni* but did not want to commit to introducing huml to the alumni coordinator without first discussing privacy/scope. See [Post-Discharge Data Ethics](../design/post-discharge-data-ethics).

### Skepticism about whether the data app would convert refusers
When asked whether the 25% who refuse the watch might be more willing if they could see their own data on a phone app, Tracy's answer: "Maybe. Maybe not. The hard nos I've gotten have been 'I don't want to be tracked.' I have paranoid clients. I have mental health patients." Useful counterpoint to the assumption that self-visibility solves refusal — for paranoid/severe-MH clients, *more visibility may not fix the underlying objection*.

### Utilization review (UR)
- Alter has *not yet* used Huml data for UR / insurance authorization, despite recognizing the potential.
- Tracy flags it as a potential future use but defers the question to the clinical team.
- Implication: the UR value frame ([Objective Data for UR](../design/objective-data-for-ur)) is not yet activated even at a customer where Tracy considers herself a power user — UR adoption requires clinician/UR-team enablement, not just product capability.

## Wishlist (Tracy's words)
1. **Auto-pair on Kipu intake** and auto-unpair on Kipu discharge. Tracy explicitly: "It'd be cool if Kipu automatically paired a watch."
2. **Daily anomaly digest** instead of per-event emails. Tracy: "I'd be way more interested in that. I probably wouldn't filter that." (UX note: needs a different sender name/subject so it doesn't hit her existing filter.)
3. **Mood transparency** — surface the underlying voice features so a human can sanity-check the score.
4. **Cross-house / cross-episode continuity** so a step-down doesn't lose the patient in the dashboard.
5. **Faster first-run voice check-in** so demos work.

## Limitations
- Single facility, single ops-side participant. Clinician perspective deferred to subsequent meeting (Tracy explicitly punted UR and mood-data questions to clinicians).
- Alter is a relatively sophisticated multi-house operator with active Jenna engagement; pain may be more articulated than at less-engaged facilities.
- Tracy's role mediates between clients, ops staff, and clinicians — her view of "what anomaly emails are for" reflects her role boundary, not necessarily what a therapist would say.

## huml Relevance
Tracy is a high-fidelity persona for the [Residential Care Staff (Ops Lead)](../entities/residential-care-staff) role and a forcing function for several roadmap items: routing anomaly alerts by role (therapist for per-event, ops for daily digest), solving the [Episode-of-Care Boundary Problem](../design/episode-of-care-boundary), making mood explainable, and fixing voice check-in cold-start latency. Her blunt feedback on post-discharge ethics shapes the framing for [Huml Connect](../product/huml-connect) — the alumni surface must be *patient-owned and patient-controlled*, not a backdoor for facility staff to monitor discharged clients.

## Related Pages
- [Residential Care Staff (Ops Lead)](../entities/residential-care-staff) — Tracy's role
- [Kipu Integration](../product/kipu-integration) — primary surface she lives in
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — filtered to trash
- [Voice Check-in](../product/voice-check-in) — first-run latency
- [Voice Biomarkers](../signals/voice-biomarkers) — mood score lacks face validity
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — twice-daily charging
- [Alert Fatigue](../design/alert-fatigue) — design implication
- [Episode-of-Care Boundary Problem](../design/episode-of-care-boundary) — house/level transitions break sync
- [Discharge Transition](../concepts/discharge-transition) — rock-out group ritual
- [Post-Discharge Data Ethics](../design/post-discharge-data-ethics) — Tracy's red line
- [Huml Connect](../product/huml-connect) — alumni-facing product implications
- [Jenna Cooper Interview](./jenna-internal-interview-2026-04) — Tracy's main contact at huml
