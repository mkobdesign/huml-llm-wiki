---
type: product-surface
tags: [watch, voice-biomarkers, onboarding, check-in]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Voice Check-in

## Summary
The voice check-in is the on-watch prompt that asks clients to "talk about your day," capturing audio used to compute [voice biomarkers](../signals/voice-biomarkers) (the input to the mood score surfaced in the daily report). Staff can assign a check-in from the Huml dashboard, and clients complete it on the Samsung Galaxy Watch. It is the primary active-input modality in an otherwise passive monitoring product.

## Details

### Known issue: first-run latency
When an ops staff member pairs a new watch and immediately assigns a check-in — typically during an onboarding demo to build client buy-in — the prompt does not appear on the watch for "quite some time." Tracy's workaround is to tell the client "just wear it, it'll ask you again tonight," but this transforms the moment of peak client interest into an anticlimax and a soft failure.

This matters disproportionately because:
- The demo moment is when consent is actively being won.
- Clients in SUD recovery include paranoid and sensory-sensitive populations already predisposed to refuse; any whiff of "broken" reinforces that refusal.
- Staff are accountable for wear rates and lose confidence in the product's reliability when they can't make the demo work.

### Downstream dependency: mood explainability
Whatever the check-in captures feeds the mood score, which is the least-trusted output in the entire report. Care staff do not currently see *why* a client scored the way they did (e.g., monotone prosody flagged as low mood), so false positives from baseline-monotone speakers erode trust in the biomarker broadly. See [voice biomarkers](../signals/voice-biomarkers).

## huml Relevance
Two independent improvements are needed:
1. **Make the first check-in appear within seconds of assignment** — or, alternatively, bundle a "demo check-in" into the pairing flow itself so it is guaranteed to fire during onboarding.
2. **Expose the features behind the mood score** in the report so staff can contextualize scores against what they know about the client (e.g., "this client has flat affect by default").

## Related Pages
- [Voice Biomarkers](../signals/voice-biomarkers) — signal derived from check-ins
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source for the latency issue
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — related onboarding/adoption context
