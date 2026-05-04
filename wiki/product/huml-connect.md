---
type: product-surface
tags: [post-discharge, alumni, mobile-app, family, peer, revenue-share, byod, telehealth]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "Robby interview (Apr 28, 2026)", "All Team Weekly Apr 27, 2026"]
last-updated: 2026-05-02
---

# Huml Connect (Post-Discharge / Alumni Product)

## Summary
Huml Connect is the planned post-discharge surface of huml — a mobile app paired with a wearable (Samsung watch the client purchases at discharge, or BYOD: Apple Watch, Fitbit, Oura, Whoop) that keeps the recovering client connected to their treatment facility's alumni program, optionally to family/loved ones, and (in the peer-recovery vision) to a state-certified Peer Recovery Coach. It is the commercial keystone of huml's billion-dollar play: the residential B2B product gets watches on wrists; Connect monetizes the [post-discharge 90-day window](../concepts/post-discharge-90-day-window) and beyond.

The revenue model is **family-pays subscription with revenue share back to the discharging facility**, creating an entirely new revenue line for treatment centers that currently capture $0 from alumni. Future state: insurance-reimbursed via Remote Patient Monitoring CPT codes, plus billable telehealth IOP/group sessions delivered through the same app.

## Details

### Core surfaces (planned, not yet built)
1. **Daily check-in / wellness loop** — gamified Hummel score combining biometrics, voice biomarker, and self-reported assessments
2. **Voice-AI companion** ("Jarvis-style")  — natural-language chat/voice, doubles as voice biomarker capture and check-in (see Robby's vision below)
3. **Family / loved-one view** — granular permissions; weekly digest vs. daily vs. real-time alerts
4. **Peer coach dashboard** — see [Recovery Coach](../entities/recovery-coach); coach gets a triaged list of who needs outreach today
5. **Alumni community feed** — analogous to [Sober Sidekick](../analogous/sober-sidekick) and Whoop teams
6. **Telehealth IOP/group sessions** — using Kipu's Zoom SDK partnership; clinician must be licensed in client's state
7. **PHQ-9 / GAD-7 push assessments** — incentivized via Hummel score
8. **Geofencing** — opt-in; alerts on leaving home, missing a meeting, entering a high-risk location

### Business model
- **Subscription**: ~$100–200/month, paid by family or eventually insurance
- **Rev-share**: ~50% back to the discharging facility's alumni program — funds an alumni coordinator the facility couldn't otherwise afford
- **Telehealth uplift**: facility's licensed clinician delivers a 90-min group of 8–12 ex-clients @ ~$180–200 per client per session — insurance-billable, not currently captured
- **Watch**: client can purchase the Samsung they wore in residential; baked into subscription

### Adoption levers (the "intervention model")
Robby's framing: family-led [interventions](../design/intervention-leverage-model) work because they combine *love + concrete consequences*. Huml Connect should encode the same dynamic. At discharge, the family + clinician + client co-author a discharge contract that names:
- What is meaningful to the client (car access, college tuition, custody, contact with kids)
- What family will revoke if the client stops engaging (watch off, missed assessments, anomalies ignored)
- What positive incentives kick in for sustained Hummel score (DoorDash credit, family approval rituals)

The app surfaces these stakes at the right moment — not constantly, not punitively.

### Why telehealth post-discharge matters
[Charlie Health](../analogous/charlie-health) proved the model: virtual IOP with cohort-grouped, license-aware clinicians achieves ~92% show rate and 94% completion vs. ~50% for traditional IOP. Cohort grouping + no-contact-outside-sessions + structured 6-week arc creates rapport without the brick-and-mortar overhead. Huml Connect can deliver this for facilities that currently have telehealth in Kipu but don't know how to use it.

### Robby's voice-AI vision
Robby has been prototyping a personal "Jarvis" using Open Claude / Hermes / Twilio voice + GPT-realtime + Claude/GPT-5 for deep work, with Linear integration and Obsidian memory. He sees this exact pattern as the post-discharge interface: client calls or texts a number, talks to their AI recovery companion, which captures voice biomarker + serves as the chatbot keeping them engaged. The natural-language interaction is what drives stickiness past the 60-day Aura/Whoop drop-off cliff.

## huml Relevance
- **This is the strategic crown jewel.** Residential B2B is the wedge; Connect is the durable revenue.
- Required dependencies (none yet built):
  - [Patient mobile app](patient-mobile-app)
  - [BYOD wearable integration](byod-wearable-integration)
  - [Family permission model](family-permission-model)
  - [Identity layer above MRN](../design/episode-of-care-boundary)
  - Telehealth SDK integration (Zoom via Kipu partnership)
  - Voice-AI conversational layer
- Mike's Q1 work plan is explicitly framed around this: month 1 research, month 2 patient app design, month 3 dashboard.

## Related Pages
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — the temporal target
- [Intervention Leverage Model](../design/intervention-leverage-model) — adoption philosophy
- [Recovery Coach (Peer Support)](../entities/recovery-coach) — the human-in-the-loop
- [Family / Loved-One Stakeholder](../entities/family-loved-one) — the payer + accountability node
- [Charlie Health](../analogous/charlie-health) — telehealth IOP model to learn from
- [Sober Sidekick](../analogous/sober-sidekick) — anonymous peer-engagement analog
- [Whoop Teams](../analogous/whoop-teams) — community gamification analog
- [Hummel Score](hummel-score) — the gamified composite
