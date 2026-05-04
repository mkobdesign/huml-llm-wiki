---
type: research-finding
tags: [internal-interview, ceo, strategy, vision, robby-stempler, post-discharge, voice-ai]
sources: ["Robby interview Apr 28, 2026 (and follow-up Apr 29)"]
last-updated: 2026-05-02
---

# Robby Stempler (Co-CEO/Founder) Strategic Interview — April 2026

## Summary
Two conversations between Mike O'Brien and Robby Stempler (co-CEO, co-founder, recovering addict, Kipu original team member) covering huml's strategic direction, the post-discharge thesis, the voice-AI companion vision, and Robby's personal recovery experience as the source of the product's design intuition. These conversations established the strategic framing that the residential B2B product is the wedge and [Huml Connect](../product/huml-connect) is the durable revenue, anchored in an [intervention leverage model](../design/intervention-leverage-model) of family-led accountability and a [voice-AI companion](../design/voice-ai-companion) as the primary post-discharge interface.

## Methodology
- Two conversations, ~45 min each, late April 2026
- Granola transcript with significant audio quality issues
- Founder/CEO context — strategic vision, not user feedback
- Robby is in long-term recovery (sober since Aug 12, 2008); his sister has been in/out of treatment ~10 years; his lived experience anchors product intuition

## Key Findings

### 1. Pilot/doctor success-rate analog as design north star
General SUD recovery success: ~6–15% one-year sobriety. Airline pilots and physicians: **>93% one-year sobriety.** The difference is *credible, certain consequences* — one strike, you lose your license/livelihood. We can't recreate that exact leverage but we can help families construct *their own* certain-consequence accountability and encode it in the app. This is the foundation of [the intervention leverage model](../design/intervention-leverage-model).

### 2. The wedge-vs-crown-jewel framing
- **Wedge**: residential B2B (Samsung watches, Kipu integration, UR-day extension) — gets watches on wrists at scale, uses clinical team as the salesforce, fast to deploy
- **Crown jewel**: [Huml Connect](../product/huml-connect) — family-pays subscription + facility rev-share + (eventually) RPM-reimbursable + telehealth IOP delivery

The billion-dollar play is Connect. Residential is the customer-acquisition channel for Connect.

### 3. Voice-AI companion as primary post-discharge interface
Robby's personal Jarvis prototype (Open Claude + Twilio voice + Linear + Obsidian memory) is explicitly the model for the post-discharge UX. Voice-first, conversational, available at 3am, captures voice biomarker passively, conducts assessments naturally. This is huml's answer to the consumer-wearable 60-day-drop-off problem. See [Voice-AI Companion](../design/voice-ai-companion).

### 4. ASAM mandates family inclusion → adoption funnel exists
ASAM 4th Edition requires facilities to attempt family inclusion in the treatment episode. The discharge-planning meeting is the moment huml onboards the family as the subscription payer and accountability node. This is a structural workflow advantage no consumer competitor has.

### 5. Telehealth IOP is unrealized billing for facilities
Kipu has Zoom SDK partnership but most facilities don't know how to use it. A 90-minute group of 8–12 ex-clients × ~$180–200 per client per session is huge unrealized revenue. huml can wrap this into Connect, with [Charlie Health's playbook](../analogous/charlie-health) as the operational reference (cohort grouping, license-aware multi-state, no-contact-outside-sessions).

### 6. Gambling addiction is the next wave
Robby's prediction: in 5 years, gambling addiction will dwarf the opioid crisis in scale. There is currently no gambling-specific treatment infrastructure — only suicidal-ideation crisis intervention. If huml can detect gambling-relapse biometric patterns (likely via geofencing + biometric anxiety spikes during sports-event windows + voice biomarker), this is a major Phase 3 expansion opportunity. See [Gambling Addiction Expansion](../concepts/gambling-addiction-expansion).

### 7. The product's history (context for legacy code)
- Started as "PRDA" — a sales tool with biometric-wearable concept
- Pivoted in 2022; raised ~$5M; hired Indian dev firm; spent ~$3M with little to show
- January 2025 reset: Rachel joins as co-CEO (came from VC fund that had invested $750K), wipes cap table in down round, dilutes everyone, restarts at low valuation
- Feb–May 2025: paid down tech debt
- November 2025: launched current product
- Renamed Hummel → Huml (final)
- Sold Robby's treatment center to focus full-time
- Pat brought in via UnitedHealth network

This explains: legacy Tech debt in code, why Rachel runs operations and Robby runs vision/sales, why the team is small but high-trust.

### 8. Personal stakes drove the product
Robby's sister overdosed during the early founding period. PHQs were getting "I'm fine, I'm fine" responses while she went out and used. The product's anti-self-report stance is born from this directly. See [Self-Report Insufficiency in Early Relapse](../concepts/self-report-insufficiency).

## Limitations
- CEO vision conversations — aspirational, not measured
- Self-reported history of failed pre-Rachel period — likely under-emphasizes successes and over-emphasizes pivot moment
- Voice-AI companion vision is technically aggressive; may be 12–18 months from production
- Predictions (gambling addiction wave, value-based care 2-year timeline) are directional, not certain

## huml Action Implications
1. Q1 design plan (research → patient app → dashboard) is correctly oriented toward Huml Connect
2. Voice-AI conversational layer should be prototyped in parallel with the patient app — they may converge
3. Discharge-planning workflow is a critical UX design surface (family onboarding moment)
4. Telehealth integration (Zoom SDK via Kipu) should be near-term roadmap item
5. Identity layer above MRN ([episode-of-care boundary](../design/episode-of-care-boundary)) is foundational and shouldn't be deprioritized in favor of features

## Related Pages
- [Huml Connect](../product/huml-connect)
- [Voice-AI Companion](../design/voice-ai-companion)
- [Intervention Leverage Model](../design/intervention-leverage-model)
- [Family / Loved-One](../entities/family-loved-one)
- [Charlie Health](../analogous/charlie-health)
- [Gambling Addiction Expansion](../concepts/gambling-addiction-expansion)
- [Self-Report Insufficiency in Early Relapse](../concepts/self-report-insufficiency)
- [Episode-of-Care Boundary](../design/episode-of-care-boundary)
