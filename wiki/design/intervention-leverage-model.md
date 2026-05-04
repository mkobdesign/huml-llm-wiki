---
type: design-insight
tags: [adoption, family, behavior-change, post-discharge, leverage, gamification]
sources: ["Robby interview (Apr 28, 2026)", "Internal interview: Rachel (Apr 14, 2026)"]
last-updated: 2026-05-02
---

# Intervention Leverage Model

## Summary
Traditional interventions work for two reasons: **(1) loved ones express genuine love and (2) they present concrete, credible consequences**. Robby's framing — applied to Huml Connect — is that the discharge plan should function as a structured, ongoing intervention encoded in software. Rather than relying on willpower, app stickiness, or generic gamification, the app should surface meaningful stakes (named by the family and client together at discharge) at the right moments to reinforce engagement.

This design philosophy explains huml's surprisingly high benchmark for retention vs. consumer wearables: the average Aura/Whoop user disengages by day 60. SUD recovery clients have *real consequences* outside the app — and surfacing those consequences is more powerful than any streak counter.

## Details

### The intervention pattern, decoded
1. **Love statements** — the family articulates why the client matters, in their words
2. **Specific consequences** — "if you do not [behavior], I will [revoke X]"
3. **Credibility** — consequences must be ones the family will actually enforce; broken threats raise mortality risk by destroying credibility for the next intervention
4. **Concrete next step** — "go today, this car is going to the airport now"

### Translating to product
| Intervention element | App encoding |
|---|---|
| Love statements | Family writes/records affirmations during discharge planning; surface them on hard days, not as anti-craving counter-arguments |
| Specific consequences | Co-authored "discharge contract" naming what client values + what family will revoke |
| Credibility | App helps family track their own follow-through; family commits to consequences in writing |
| Concrete next step | Real-time prompts during anomaly windows: "call your peer coach now", "go to your home group" |

### When to surface stakes
- **Not constantly** — surveillance fatigue + shame spiral
- **At anomaly detection** — when out-of-baseline behavior suggests increased relapse risk
- **At missed engagement** — weeks of low Hummel score, days without watch on, declined assessments
- **At weekly cadence** — gentle reminder of what's at stake, not a threat
- **At relapse-risk windows** — first 72 hours post-discharge, return-to-trigger-environment, first 90 days

### Why this beats generic gamification
Duolingo-style guilt streaks work for low-stakes habits but feel cruel and hollow for SUD recovery. Aura's "Optimal" / "Pay Attention" feels disconnected from real life. The intervention model uses **actual stakes from the client's life** — something Whoop teams ([analog](../analogous/whoop-teams)) gestures at via social accountability, but never personalizes to consequence.

### The pilot/doctor analog
Robby points out airline pilots and physicians have ~93% recovery success vs. ~6–15% general SUD recovery success — *because* the consequences (loss of license, livelihood) are credible and certain. We cannot recreate that exact leverage for general clients, but we can help families construct their *own* version of certain-consequence accountability and encode it in the app.

### Risks to navigate
- **Coercion vs. care**: app must always feel like support, not surveillance, even when surfacing stakes
- **Family abuse**: a controlling family member could weaponize the leverage UI; client must retain revocation rights
- **Shame spiral**: surfacing stakes after a slip can entrench shame; design must combine consequence visibility with [judgment-free repair pathway](../analogous/sober-sidekick) (Sober Sidekick parallel)
- **Credibility collapse**: if family fails to enforce, app loses meaning. App should help family pre-commit and tracks their own follow-through.

## huml Relevance
- Foundational philosophy for [Huml Connect](../product/huml-connect) adoption design
- Replaces or supplements traditional gamification (Hummel score) with personally meaningful stakes
- Differentiates huml from consumer wearables which cannot access these life-level stakes
- Maps directly to family permission model and discharge planning workflow

## Related Pages
- [Huml Connect](../product/huml-connect) — product surface
- [Family / Loved-One](../entities/family-loved-one) — primary co-author of stakes
- [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window) — the at-risk period
- [Sober Sidekick](../analogous/sober-sidekick) — judgment-free counterweight
- [Whoop Teams](../analogous/whoop-teams) — social accountability analog
- [Self-Report Insufficiency in Early Relapse](../concepts/self-report-insufficiency) — why we can't rely on the client alone
