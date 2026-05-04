---
type: analogous-product
tags: [whoop, wearable, hrv, recovery, strain, alcohol-detection, gamification]
sources: ["AI panel transcript Apr 23, 2026", "Internal interview: Rachel (Apr 14, 2026)"]
last-updated: 2026-05-02
---

# Whoop

## Summary
Whoop is the leading subscription wearable for athletic-recovery monitoring, built around three core scores: Strain, Recovery, and Sleep. Its HRV-based recovery score is famously sensitive to alcohol — "if I have a beer the night before, my Whoop score is yelling at me the next day" (Rachel) — making it one of the most relevant analogs for SUD-recovery wearables. The 14-day battery life makes it BYOD-friendly for outpatient/post-discharge use, though it requires a phone connection (disqualifying for residential lockdown).

For huml, Whoop is a critical reference: composite-score-done-well, alcohol-sensitivity-as-feature, and the [Whoop Teams](whoop-teams) community layer.

## Details

### Strengths
- HRV-based recovery is highly relevant to SUD physiology
- Alcohol shows up clearly the next morning — useful clinically
- 14-day battery (vs. Samsung's 24h) makes outpatient adherence easier
- [Whoop Teams](whoop-teams) is the strongest community-gamification analog
- Athlete-grade HRV accuracy

### Weaknesses
- Requires phone Bluetooth connection — fails in residential lockdown
- Sleep classification weaker than Oura (over-classifies sedentary phone-scrolling as sleep)
- Performance-optimization framing not appropriate for SUD audience
- Subscription model conflicts with facility-pays B2B economics

### Why huml uses Samsung instead in residential
Samsung's enterprise solution allows raw-data access without a paired phone; this is the only wearable that supports the residential lockdown use case. Whoop becomes relevant only in PHP/IOP/OP and post-discharge where phone access returns.

### The alcohol-detection feature
Rachel: "my Whoop score is yelling at me the next day [after a beer], but my Aura ring's fine." HRV-based recovery scoring is differentially sensitive to alcohol vs. ring-form-factor wearables. This makes Whoop a strong BYOD candidate for outpatient huml deployments specifically targeting alcohol-use disorder relapse risk.

### What Whoop's score model does right
- **Three independent dimensions** (Strain/Recovery/Sleep) — multiple paths to a "good day"
- **Real number, not label** (Recovery 67% beats "Good")
- **Daily story format** — today's narrative, not a generic dashboard
- **Push notifications calibrated** — surfaces only what changed materially

## UX Patterns Observed
- Three-dimensional daily score (Strain / Recovery / Sleep)
- Numeric scores with color-coded bands
- Heavy use of comparisons-to-yourself, light comparisons-to-others
- Strain Coach (recommended target effort for the day)
- Stress monitor (post-launch)

## What huml Could Borrow / Avoid
**Borrow:**
- Multi-dimensional composite (Hummel score should not collapse to one axis)
- Alcohol-sensitive HRV interpretation in BYOD outpatient flows
- Daily-narrative format for the post-discharge surface
- Calibrated, low-frequency push notifications

**Avoid:**
- Performance/strain framing
- Subscription-direct-to-consumer pricing strategy
- Phone-required architecture (won't work residential)

## Related Pages
- [Heart Rate Variability](../signals/heart-rate-variability)
- [Whoop Teams](whoop-teams) — community feature
- [Oura Ring](oura-ring) — counter-pattern on labeling
- [Hummel Score](../product/hummel-score) — huml's composite
- [Sleep Quality & Regularity](../signals/sleep-quality-regularity)
