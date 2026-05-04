---
type: design-insight
tags: [patient-adoption, generational, onboarding, consent, privacy, framing]
sources: ["What Customers Said About Hummel at Kipu — Apr 2026"]
last-updated: 2026-04-29
---

# Surveillance vs. Support Framing

## Summary
A recurring adoption barrier surfaced across multiple operator conversations at the Apr 2026 Kipu Customer Event: **patients over ~45 default to a surveillance frame** when shown a continuous biometric wearable ("the government is watching me"), while younger patients are largely fine with it. This is not a one-off — it surfaced unprompted in multiple settings. Left unaddressed, it directly suppresses watch-wear compliance for an entire demographic segment of the patient population.

The fix is not technical. It's a framing problem in onboarding language, consent UX, and the operator's introduction script. The same locked-down device story that reassures operators about theft also reassures patients about repurposing — the watch can't be turned against them, can't share their data outside the care team, can't be remotely activated for new uses.

## Details
### What patients hear vs. what we say
| What we say | What 45+ patients hear |
|---|---|
| "Continuous biometric monitoring" | Tracking |
| "Voice check-in" | Recording me |
| "GPS-verified attendance" | Location surveillance |
| "Anomaly detection" | They'll know when I slip |
| "Care team dashboard" | A file on me |

The younger cohort (≤45, especially ≤35) has effectively normalized continuous tracking via consumer wearables, social media, and ride-share/delivery apps. The older cohort grew up with privacy as a default and views state/institutional monitoring as adversarial — historically reasonable given the carceral history of US drug policy, particularly for Black and Latino patients.

### Pattern: name the threat model, then close it
1. **Acknowledge the concern out loud.** "A lot of folks worry this is surveillance — let me show you what it actually does and doesn't do."
2. **Show the boundary.** Who can see the data (named care-team roles), who can't (insurer, court, family by default).
3. **Show the lock.** Locked-down device — can't be repurposed for tracking outside the care relationship.
4. **Show the off-switch.** Patient consent is revocable; non-wear has no punitive consequences (unlike, e.g., court-ordered monitoring).
5. **Anchor in benefit.** "This is how your care team noticed you weren't sleeping last week before you mentioned it."

### Adjacent constraints
- **Court-ordered patients** are a separate population where surveillance framing is more directly accurate; product flows must distinguish voluntary clinical use from compulsory monitoring use.
- **Consent UX** must be readable at a 6th-grade level and offered in Spanish. FQHC populations skew lower literacy.
- **Patient-facing language in Huml's mobile app** should never use the words "monitor," "track," or "detect." Prefer "notice," "check in," "learn your patterns."

## huml Relevance
1. **Onboarding script for the operator.** Every facility-deployment training should include a 60-second script for introducing the watch to a 45+ patient that names the surveillance concern up front.
2. **Consent UX redesign.** Move from a checkbox-and-EULA model to a 3-screen explainer: (1) what we see, (2) who sees it, (3) how to stop. See [Post-Discharge Data Ethics](post-discharge-data-ethics) for the discharge-window analog.
3. **Patient-app language audit.** Replace surveillance-coded vocabulary across the patient app and watch UI.
4. **Demographic-aware onboarding.** Detect age (or accept a self-segment) and serve a more thorough trust-building flow to older patients.
5. **Document the threat model publicly.** A short "What Huml sees and doesn't see" patient-facing document — usable by case managers, recovery coaches, and family members during the trust-building conversation.

## Related Pages
- [Kipu Customer Feedback Apr 2026](../research/kipu-erissa-customer-feedback-2026-04) — source of the pattern
- [Locked-Down Device Story](locked-down-device-story) — same lock, patient-facing version
- [Post-Discharge Data Ethics](post-discharge-data-ethics) — adjacent consent/access constraint
- [Watch Battery & Compliance Friction](watch-battery-compliance-friction) — adjacent compliance/wear barrier
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — population where this matters most
