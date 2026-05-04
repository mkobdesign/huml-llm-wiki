---
type: research-finding
tags: [strategy, investment-memo, business-model, market-analysis, competitive-landscape, b2b-saas]
sources: ["sources/Pretaa_Updated.pdf — Pretaa / Huml Health Investment Memo and Strategic Plan"]
last-updated: 2026-04-30
---

# Pretaa / Huml Health — Investment Memo & Strategic Plan

## Summary
The Pretaa/Huml investment memo is the canonical strategic document for the company as of early 2026. It frames Huml as the first passive biometric monitoring platform purpose-built for behavioral health, positions peer recovery coaches as the primary human-in-the-loop, and establishes a B2B SaaS model ($150/patient/month) with a B2B2C alumni revenue-share extension. Active footprint: 280+ users across 17+ partner facilities with a 21-customer roster and an 80+ name pipeline. $8.5M raised; LTV $390 / CAC $140 / LTV:CAC 2.78 — approaching but not at the 3:1 target.

The document is the single most comprehensive view of Huml's commercial reality, customer behavior (Kiwi Recovery, Emotion Wellness), competitive positioning (OpiAID, Behaivior, ViviHealth as direct overlap), and clinical evidence base. It introduces the **Recovery Stability Index (RSI)** as the unifying clinician-facing score and codifies the strategy of being "the EMR for peer coaches."

## Methodology
Internal investment memo synthesizing: (1) customer interviews (Kiwi Recovery, Emotion Wellness, Pathways, Sunflower); (2) market reports (William Blair July 2024, Kalkine Media 2024, SAMHSA 2022, Statista 2023); (3) peer-reviewed research across HRV, sleep, stress, SpO2; (4) competitive intelligence on 12+ direct/adjacent competitors; (5) financial and operating data through Q1 2026.

## Key Findings

### Strategic Thesis
**Self-report fails in recovery. Physiology does not.** Heart rate, HRV, sleep, and routine shift hours-to-days before behavior does. 85% of SUD patients relapse; 90 days post-discharge is the highest-risk window. No passive monitoring platform exists for behavioral health today. See [Self-Report Insufficiency](../concepts/self-report-insufficiency) and [Post-Discharge 90-Day Window](../concepts/post-discharge-90-day-window).

### Commercial Model
- **B2B SaaS:** $150/patient/month, 12-month contracts, 80% census minimum, success-based setup fee
- **B2B2C alumni:** Profit-share with facility on retained alumni (~$50-100/month ring fee)
- **Optional models:** Some facilities (Emotion) prefer to cover ring costs in-house and skip rev-share for cheaper client access; others (Kiwi) view rev-share as significant upside
- **Other streams:** Consumer DTC app, anonymized data licensing, peer-recovery infrastructure license to FQHCs
- See [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales).

### Peer Recovery Pilot Model
10 patients per care team, 6-month monitoring period, Samsung Galaxy Watch provided (no smartphone required), DoorDash gift card incentives. Four-step workflow: Watch → Insight Engine → Coach Dashboard → Recovery Coach Acts. See [Recovery Coach](../entities/recovery-coach).

### Customer Roster (21 active)
Berkshire Transition Network, The Guest House, Country Road Recovery, Sunflower Recovery, Detox LA, Steuben County, Greylock Recovery, Lantana Recovery, Tunnel Vision Recovery, Oceanside Mental Health, First City Recovery Center, Emotion Wellness, Borden Cottage, Alpas Wellness, Kiwi Recovery, Precision Recovery, Start Up Recovery, Real Recovery Solutions, Serenity Park, Zia Recovery, Regard Recovery (200 beds, Wheeling WV).

### Pipeline (80+ facilities)
Includes RCA, American Addiction Centers, Cumberland Heights, The Meadows Texas, Oklahoma County Drug Court, Lumina Recovery, Banyan, Phoenix House Texas, Recovery Unplugged, Constellation Behavioral Health, Advanced Recovery Systems.

### Unit Economics (Current)
- ARPU: $90/customer/month (lower than $150 list — reflects intro pricing, mix)
- Gross margin: 65%
- Avg customer lifetime: 12 months
- LTV: $390 | CAC: $140 | LTV:CAC: 2.78x (below 3:1 target)
- Burn multiple target: <1.5
- Churn target: <5% | NRR target: 80%+

### Funding Targets
- $17M valuation: requires ARR $1-3M, 70-100% YoY growth, 50-60% GM, $2B+ TAM
- $28M valuation: requires ARR $2-5M, 70%+ GM, 100% YoY growth, $5B+ TAM, 3:1 LTV:CAC

### Strategic Weaknesses Acknowledged
- Tech debt requires re-architecture
- Wearable-to-platform sync issues
- Missed early 2025 milestones forced down-round bridge
- Cash runway tight through 2026
- Reliant on Robby for GTM/sales — single point of failure
- Patent only pending; LifeTraq holds adjacent pending IP

### Competitive Reality
Three direct competitors with very-high overlap: **OpiAID** (Wilmington NC, MOUD-focused, claims 99.7% withdrawal accuracy), **Behaivior** (Pittsburgh, VA/veterans study published, MIT Solve), **ViviHealth** (LA/TX deployments, Vivi360 platform with ViviClinic + ViviCompanion). See [Direct SUD Biometric Competitors](../analogous/direct-sud-biometric-competitors).

Huml's wedge: only player combining multi-signal biometrics + voice + peer-coach workflow + Kipu-derived industry relationships + four owned facilities as testbed.

## Limitations
Internal document; market and competitive claims are self-reported. Some metrics (ARPU $90 vs list $150) suggest realized pricing significantly under-shoots stated pricing. "280+ users" across 17+ facilities ≈ 16 users/facility — small footprint relative to 80% census commitments. Churn listed as "unknown" despite 12-month avg lifetime claim — internal inconsistency.

## huml Relevance
This is the strategic ground truth for all current product decisions. Anchors: (1) commercial model is B2B SaaS to treatment centers, not DTC; (2) peer recovery is the differentiated wedge; (3) RSI is the unifying clinical artifact to build toward; (4) competitive moat depends on Kipu relationships + clinical validation, not hardware; (5) the post-discharge alumni revenue share is the LTV multiplier.

## Related Pages
- [Recovery Stability Index (RSI)](../product/recovery-stability-index) — the unifying clinical score
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales) — how Huml is actually sold today
- [Direct SUD Biometric Competitors](../analogous/direct-sud-biometric-competitors) — OpiAID, Behaivior, ViviHealth
- [Customer Pain Points (Treatment Center)](../design/customer-pain-points-treatment-center) — flagged usability/reliability issues
- [Pricing & Unit Economics](../concepts/pricing-unit-economics) — current model
- [Robby Stempler Strategic Interview](robby-interview-strategy-2026-04) — companion strategic source
- [Post-Discharge Positioning](../design/post-discharge-positioning) — strategic frame this memo supports
