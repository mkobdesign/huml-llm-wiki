---
type: signal
tags: [signal, voice, mood, biomarker, explainability]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Voice Biomarkers

## Summary
Voice biomarkers are acoustic and prosodic features extracted from a client's on-watch [voice check-in](../product/voice-check-in) — pitch, affect, speaking rate, energy, and similar — aggregated into a mood/affect score that appears on the daily report. In principle, voice is one of the more promising non-invasive signals for detecting depression, craving states, and early relapse risk. In practice at Alter, it is the least-trusted tile in the report.

## Details

### Current state at Alter
- A monotone-speaking client consistently reads as "mood down," which staff recognize as a false positive ("that's just the way she sounds").
- The score is presented without explanation of its inputs, so staff cannot distinguish a genuinely low-mood day from a baseline-flat-affect artifact.
- Tracy explicitly called out wanting "more of the data behind it" — specifically the voice-biomarker features that drove the score.

### Trust failure mode
Because the *most visible* output (mood) is the *least trustworthy*, it drags down trust in the full daily report. This is a classic explainability failure: a probabilistic score surfaced without its underlying evidence gets judged on its worst cases and then dismissed wholesale.

## Clinical Significance in Recovery
Voice biomarkers are clinically relevant to SUD recovery for several reasons:
- Affective flattening and withdrawal are correlated with relapse risk.
- Voice changes can precede behavioral changes detectable from movement or sleep.
- Voice is one of the few modalities that captures *cognitive/emotional* state, not just autonomic or behavioral state.

However, population-level voice models can misfire on individuals whose baseline prosody deviates from the training distribution (flat affect, neurodivergent speakers, non-native English, regional speech patterns). Personalized baselines are essential.

## Baseline & Anomaly Detection Notes
- A **per-client voice baseline** must be established before mood deltas are surfaced, not a population-mean comparison.
- The report should expose both the score *and* which features changed relative to baseline ("pitch variability down 30% vs. your 2-week baseline") so staff can contextualize.
- Flag *deltas*, not absolute levels — a monotone client's relevant signal is deviation from their own monotone norm, not comparison to a chatty norm.
- Consider a confidence/coverage indicator: how many check-ins in the baseline window, how recent, to prevent surfacing scores from thin data.

## huml Relevance
This signal is central to Huml's relapse-prediction thesis (voice is one of the few windows into emotional state), but it is currently its weakest public output. Fixing it requires (1) per-client baselining, (2) feature-level explainability in the UI, and (3) coverage/confidence gating before showing a score at all.

## Related Pages
- [Voice Check-in](../product/voice-check-in) — capture surface
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source of the trust-failure observation
- [Alert Fatigue](../design/alert-fatigue) — related principle: don't surface low-confidence signals
