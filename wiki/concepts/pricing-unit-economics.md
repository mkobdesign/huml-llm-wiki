---
type: clinical-concept
tags: [pricing, unit-economics, business-model, ltv-cac, saas-metrics]
sources: ["sources/Pretaa_Updated.pdf — Unit Economics & Financial Plan section"]
last-updated: 2026-04-30
---

# Pricing & Unit Economics

## Summary
Huml prices treatment-facility SaaS at **$150/patient/month** on 12-month contracts with an 80% census minimum and a success-based setup fee. Realized ARPU is currently **$90/customer/month** — reflecting heavy intro discounting (first 3 months) and customer mix. Current LTV is $390, CAC is $140.17, yielding a **2.78x LTV:CAC ratio** — approaching but not yet at the 3:1 target. Gross margin is 65%; target is 70%+. Avg customer lifetime is reported at 12 months but churn is officially "unknown" — a flagged data gap.

## Details

### Pricing Tiers
| Stream | Price | Term | Notes |
|---|---|---|---|
| Treatment facility SaaS | $150/patient/month | 12 months, 80% census min | Setup fee on top, success-based |
| Alumni subscription | ~$50-100/month | 12 months | Profit-share with facility (optional) |
| Consumer DTC | TBD (in-app + yearly SaaS) | — | Not yet launched |
| Data insights | Custom | — | Anonymized analytics for payers/pharma/researchers |
| Peer recovery infra license | Custom | — | FQHCs, community clinics |

### Current Metrics (Q1 2026)
- **ARPU:** $90/customer/month (vs. $150 list — ~40% under)
- **Gross margin:** 65%
- **Avg customer lifetime:** 12 months (matches contract length)
- **LTV:** $390
- **CAC:** $140.17
- **LTV:CAC:** 2.78x (target 3:1)
- **Churn:** Unknown (data gap)
- **MRR target trajectory:** $10k → $50k/month

### Target KPIs
- MoM revenue growth: 10-20%+
- Burn multiple: <1.5
- Churn: <5%
- Net revenue retention: 80%+
- Net dollar retention (B2B target)

### Funding Milestones
- **$17M valuation:** ARR $1-3M, 70-100% YoY growth, 50-60% GM, $2B+ TAM, 3:1 LTV:CAC, <5% churn
- **$28M valuation:** ARR $2-5M (5-14x multiple), 70%+ GM, 100% YoY growth, $5B+ TAM, 3:1 LTV:CAC, <5% churn

### Pricing Tensions
1. **List vs. realized gap.** $150 list, $90 realized = 40% discount. Either intro pricing is consuming margin or list price is aspirational. Tightening this gap is a near-term ARPU lever.
2. **Optional rev-share.** Some facilities (Emotion) decline alumni rev-share in exchange for cheaper client access; others (Kiwi) embrace it. The optionality preserves deal flexibility but creates two LTV models the cap planning has to support.
3. **80% census minimum is a friction point** for facilities with seasonal or fluctuating census. Quarterly reconciliation softens but does not eliminate this.

## huml Relevance
Design implications:
- **Patient-app onboarding completion** has direct revenue impact via the alumni rev-share path. Engagement = retention = LTV.
- **Compliance dashboards** that help case managers re-engage non-responders directly defend the 80% census minimum.
- **Two billing flows** (rev-share-on / rev-share-off) must be transparent in the customer-facing dashboard without confusing day-to-day users.

## Related Pages
- [Pretaa Investment Memo](../research/pretaa-investment-memo-2026)
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales)
- [Post-Discharge 90-Day Window](post-discharge-90-day-window)
- [Value-Based Care Transition](value-based-care-transition)
- [Huml Connect](../product/huml-connect) — alumni revenue stream
