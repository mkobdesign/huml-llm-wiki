---
type: analogous-product
tags: [virtual-therapy, dtc, subscription, churn, cac]
sources: ["Canaccord Genuity Initiation, 3 April 2025, pp. 27–30"]
last-updated: 2025-04-03
---

# BetterHelp (Teladoc Health)

## Summary
BetterHelp is the largest DTC virtual-therapy platform globally, generating $1.04B in 2024 revenue with ~400K paying users. Acquired by Teladoc in 2015 for $3.3M plus contingent payments, it scaled rapidly during COVID but has since contracted: revenue declined 8.2% in 2024 (vs. +41% in 2022), users down 5.9% y/y in Q4'24 from a 2Q'23 peak of 476K. The decline is driven by escalating customer acquisition costs (CAC) for a cash-pay-only model, member churn, and a strategic decision to balance growth vs. profitability. Teladoc is now (slowly) building infrastructure to make BetterHelp accept insurance — an admission that pure DTC at scale is structurally unsustainable.

## UX Patterns Observed

### Pricing Experiments
- Historical: monthly subscription with unlimited messaging + scheduled live sessions
- 3Q'24 experiment: **weekly pricing offer** — improved conversion and CAC, though increased churn. Net positive for unit economics.
- Lesson: short-commitment pricing reduces friction at signup but raises retention burden. For huml, this maps to onboarding commitments — a 14-day trial of watch wear is more onboardable than a 90-day commitment, even if 90-day data is more valuable.

### International + Channel Diversification
- ~20% of BetterHelp revenue is international (~$200M)
- 60+ EAP partners distribute BetterHelp B2B
- myStrength, myStrength Complete, BetterHelp for Business — multiple overlapping B2B SKUs

### Confused Product Architecture
The Canaccord analyst explicitly flags that Teladoc's mental-health portfolio (myStrength, myStrength Complete, BetterHelp for Business, BetterHelp DTC, mental health via Integrated Care) is **confusing to customers**, leading to "not now" stalls in the sales process. This is a cautionary tale.

## What huml Could Borrow / Avoid

### Borrow
- **Trial-pricing pattern**: Lower-commitment entry points (weekly vs. monthly) drove conversion. For facility partnerships, a 30-day pilot with clear exit is more sellable than a 12-month minimum.
- **International optionality** (later): mental-health frameworks differ but biometric anomaly detection is largely modality-agnostic. Long-term, huml's signal layer is more portable across regulatory regimes than a clinician-network business.

### Avoid
- **Pure DTC at scale**: BetterHelp's CAC trajectory shows that consumer mental-health acquisition gets more expensive, not cheaper, as the category matures. huml's facility-channel + Kipu-integrated distribution is the correct strategy.
- **SKU sprawl**: Teladoc has ~5 overlapping mental-health products and is paying the price in sales-cycle friction. huml should resist creating per-segment SKUs (one for residential, one for IOP, one for outpatient) and instead expose a single product with role-scoped views.
- **Cash-pay-only**: With 70%+ of US patients now expecting insurance coverage for mental health (post-MHPAEA), out-of-pocket-only is a shrinking ceiling.

## huml Relevance
BetterHelp is most useful as a **negative example**: it demonstrates that a high-quality clinical product can lose share when the business model (DTC cash-pay, fragmented SKUs) doesn't fit how patients buy mental healthcare. For huml, the strategic implication is to (1) lean into facility B2B distribution with clear single-SKU pricing, (2) prepare insurance-reimbursement infrastructure earlier than feels necessary (Teladoc only started this in 2024 and admits it'll take "several quarters"), and (3) avoid the temptation to launch a parallel D2C app for self-pay recovery patients.

## Related Pages
- [Talkspace](./talkspace) — succeeded by pivoting to in-network earlier than BetterHelp
- [SUD Mental Health Market Context](../research/sud-mental-health-market-2025)
- [Hybrid Care Model](../design/hybrid-care-model)
