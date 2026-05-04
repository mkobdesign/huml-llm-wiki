---
type: product-surface
tags: [ama, prediction, machine-learning, anomaly, retention, residential]
sources: ["AI panel transcript Apr 23, 2026", "Birds of a Feather Apr 23, 2026", "Internal interview: Rachel (Apr 17, 2026)"]
last-updated: 2026-05-02
---

# AMA Prediction Algorithm

## Summary
huml has been beta-testing an Against-Medical-Advice (AMA) prediction model trained retrospectively on ~3,000–4,000 patients' biometric data leading up to their AMA events. The model uses **120 different datapoints** and produces a per-patient AMA-risk score. The most predictive feature is counter-intuitive: it is not a monotonic downward trend in wellbeing, but **high variability** — a patient oscillating between very-good days and very-bad days is the strongest AMA precursor.

Layered on this is an interventional learning loop: when a clinician acts on the prediction, the system tags the action and tracks downstream outcomes, building a closed-loop feedback dataset for future model improvement.

## Details

### The variability insight
The team initially expected AMA to look like progressive deterioration — falling sleep, rising HR, plummeting Hummel score. In practice, the strongest signal is **bimodal oscillation**: "oh I'm doing great → oh this sucks → oh I'm doing great → oh this sucks." This pattern reflects internal ambivalence about staying in care — the back-and-forth of "I want to leave / no I want to get better" — and shows up in autonomic data before it shows up in self-report.

This is why it is critical that anomalies are scored against the patient's **own baseline variability**, not a population average. A patient who is consistently in a stressed state is *not* at AMA risk; a patient swinging between extremes is.

### Why episode boundaries break this
The model needs ~14 days of baseline to detect oscillation patterns reliably. When a client transitions ASAM levels and gets a new MRN ([episode-of-care boundary](../design/episode-of-care-boundary)), the model loses its baseline. Identity reconciliation across episodes is therefore a prerequisite for reliable AMA prediction in real-world deployment.

### Top-3 reasons output
The model outputs not just a risk score but the **top-3 contributing factors per patient**, which is what clinicians actually use. At the Kipu conference, Pat reported that this output was specifically requested by attendees — they cared less about the score and more about why-this-patient-now. This drives a clinician-pre-contact-primer pattern (already documented).

### Insurance posture
Insurance is "scared shitless" of objective biometric data underlying UR justifications. Peer-review denials drop because the data isn't refutable in the way clinical narrative is. AMA-prediction outputs feed directly into UR continued-stay justification — "this patient is at elevated AMA risk; releasing them now likely results in readmission within X days."

### Status
- Beta-tested for ~3 years on internal data
- Not yet GA — live in select facilities
- One of huml's most defensible IP assets given the dataset moat
- Gated on identity reconciliation and the production data pipeline

## huml Relevance
- A primary differentiator vs. generic wearable analytics (Whoop, Oura, Garmin)
- Anchors UR/billing ROI story ("5.6 extra UR days") with concrete clinical mechanism
- Underpins [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — Watch / Reach Out / Crisis tiers can use AMA risk score as one input
- Validates [Conroy 2022 sleep variability finding](../research/conroy-sleep-variability-relapse-2022) at the wearable level — variability, not absolute level, is the relapse signal

## Related Pages
- [Conroy et al. 2022 — Sleep Variability & Relapse](../research/conroy-sleep-variability-relapse-2022)
- [Episode-of-Care Boundary](../design/episode-of-care-boundary) — prerequisite for accuracy
- [Tiered Escalation Pathways](../design/tiered-escalation-pathways) — downstream consumer of the score
- [Clinician Pre-Contact Primer](../design/clinician-pre-visit-primer) — how the top-3 reasons surface in UI
- [Self-Report Insufficiency in Early Relapse](../concepts/self-report-insufficiency) — why biometrics beat self-report
