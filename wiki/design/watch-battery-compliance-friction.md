---
type: design-insight
tags: [compliance, battery, wear-rate, operations, hardware]
sources: ["Huml experience chat — Mike O'Brien & Tracy (Alter), Apr 16 2025"]
last-updated: 2025-04-16
---

# Watch Battery & Compliance Friction

## Summary
Real-world Samsung Galaxy Watch battery life at Alter is perceived as ~8 hours (vs. a stated ~16 hours), forcing staff to run a **twice-daily charging routine** — at morning meds and at dinner. Each charge cycle is an opportunity for a client to not put the watch back on, and empirically many don't. The single biggest determinant of data coverage at this facility is not refusal — it's the charge-then-forget gap.

## Details

### The wear-rate funnel
1. **Willing to wear at intake:** ~70% of clients.
2. **Hard refusal:** ~25–30% (sensory issues, paranoia, "don't want to be tracked," comorbid mental-health concerns). Staff will not — and ethically should not — coerce.
3. **Willing but lossy:** of the 70%, a meaningful fraction take the watch off to charge and don't re-don. Tracy has to actively remind clients "pretty much daily."

### Consequences
- Data gaps are structural, not random. They cluster around charge windows (mornings and evenings).
- Sleep data is partially protected (watch is typically worn overnight after the dinner charge), which may explain why sleep is Tracy's favorite report — it has the best coverage.
- Metrics that need sustained wear windows (skin temp, SpO2) hit "not enough data" states and erode trust.
- Ops staff carry a recurring task burden (chase down non-wearers) that they perceive as annoying overhead.

### Design implications
- **Design for gaps, not continuity.** Baselines and anomaly detection must be robust to 8-hour-on / 2-hour-off cycles with occasional full-day dropouts.
- **Coverage visibility.** Both staff and patient UIs should show *how much* of the day was actually captured, so "not enough data" is never a surprise.
- **Routine-anchored reminders.** Tie re-don reminders to the existing facility routine (meds pass, meals) since those are already enforced. A push to the *staff* dashboard listing "clients whose watch has been off-wrist for >X hours after a charge" is probably higher-leverage than a push to the client.
- **Hardware/firmware next review.** If the ~8-hour figure holds up to measurement, it's a hardware selection question, not only a UX question. Worth instrumenting battery telemetry to ground-truth Tracy's perception.
- **Don't punish the patient for the gap.** Patient-facing mobile reports should never blame the client for missing data; frame as "we captured X hours today" and move on.

## huml Relevance
Every clinical feature Huml ships rides on top of wear-time. Improving the charging/re-don loop has higher ROI than any single algorithmic improvement to anomaly detection. This insight should bound roadmap decisions: a feature that assumes continuous wear is, at Alter today, a feature that works for a minority of client-hours.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — source
- [Residential Care Staff](../entities/residential-care-staff) — carries the charging burden
- [Kipu Integration](../product/kipu-integration) — where wear-coverage indicators should surface
- [Voice Check-in](../product/voice-check-in) — check-in frequency must survive the gap pattern
