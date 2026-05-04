---
type: product-surface
tags: [voice, check-in, watch, onboarding, demo, voice-biomarkers]
sources: ["Tracy interview Apr 2025", "Tracy follow-up Apr 16 2025"]
last-updated: 2025-04-16
---

# Voice Check-in

## Summary
The voice check-in is the on-watch prompt that asks the patient to speak briefly about their day, capturing a short audio sample for [voice-biomarker analysis](../signals/voice-biomarkers) (powered by [Canary Speech](../analogous/canary-speech)). It is a critical surface because it is the one place where the patient *actively* interacts with the watch — every other signal is passive. It is also the *primary onboarding moment* where ops staff demonstrate Huml to a new client.

Its core UX problem is **first-run latency**: when a watch is freshly paired and a check-in is manually triggered to demo the experience, the prompt does not appear on the watch for "quite some time." This kills the onboarding moment. Tracy: "I'm trying to get the clients excited about it. I'm like, 'well, I don't know, it's supposed to be popping up now.'" The first impression of the most active feature is an error-shaped silence — and the fallback ("just wear it, it'll ask you again tonight") removes the demo's persuasive power and pushes the moment of trust-building hours into the future.

## Details

### Current first-run flow
1. Ops staff pairs watch to a client in Kipu.
2. Ops staff assigns/triggers a check-in to demo the experience.
3. Watch does not display the prompt for an indeterminate but noticeable delay.
4. Ops staff covers with "it'll ask you again tonight."
5. Client's first interaction with the feature is a no-op.

### Why this matters more than it looks
- **Onboarding is the only moment Huml gets a captive, supervised demo audience.** A delayed prompt forfeits that.
- **The voice check-in is the patient's primary active touchpoint** — its perceived reliability sets the trust baseline for the entire system.
- **Refusal rate (~25%) is partly emotional**, and a smooth first-run could plausibly convert ambivalent clients who would otherwise drift to refusal. A failed first-run does the opposite.
- **Sales/clinical demos** at conferences and customer onboarding likely hit the same cold-start path — see Kipu conference notes.

### Likely root causes (to validate with engineering)
- Watch-to-cloud sync interval / push delay on first pair
- Bluetooth/companion-app handshake completion before prompts can route
- Server-side scheduling cadence that doesn't honor manual triggers as a high-priority bypass

### Design fix candidates
1. **Manual-trigger fast path**: any ops-initiated "send check-in now" should bypass standard scheduling and target sub-30-second delivery.
2. **Demo mode**: a one-tap "demo check-in" that uses a non-data-saving prompt purely to show the UX, available immediately on pair.
3. **Pair-completion confirmation**: a visible "watch is ready" state on the companion app/Kipu before the staff offers a demo, so the staff doesn't trigger early.
4. **On-watch fallback prompt**: if cloud is slow, the watch generates the demo prompt locally so the demo always works.
5. **Onboarding script alignment**: training materials should script the demo to occur at a known-good moment (e.g., after first sync) rather than immediately on pair.

## huml Relevance
The voice check-in is the only place where Huml asks the patient to *do something*, and the demo of it is the moment that builds or breaks trust. Cold-start latency is a high-leverage fix because it improves both real-world wear/use *and* every sales/onboarding demo. Closely tied to the [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing) problem: a glitchy first interaction reinforces "this thing is watching me but doesn't work," while a smooth one reinforces "this thing is for me."

## Related Pages
- [Voice Biomarkers](../signals/voice-biomarkers) — what the check-in feeds
- [Canary Speech](../analogous/canary-speech) — vendor
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — adjacent watch-side friction
- [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing) — first-impression context
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — primary evidence
- [Residential Care Staff](../entities/residential-care-staff) — who runs the demo
