---
type: analogous-product
tags: [telehealth, iop, virtual-care, cohort, multi-state, retention, sud, mental-health]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "Robby interview (Apr 28, 2026)", "All Team Weekly Apr 27, 2026"]
last-updated: 2026-05-02
---

# Charlie Health

## Summary
Charlie Health is the largest virtual Intensive Outpatient (IOP) provider in the US, serving high-acuity teens and young adults including SUD-specific tracks with 24-hour admit. Founded ~2020, raised ~$110M+, expanded from ~1,000 clients to massive scale in four years. Their breakthrough was an operational model that combines (1) cohort-grouped peer matching, (2) license-aware multi-state clinician deployment, and (3) strict no-contact-outside-sessions rules — producing **92%+ show rates and 94%+ completion rates** vs. ~50% for traditional in-person IOP.

For huml, Charlie Health is both the closest competitor in the post-discharge IOP space and a proof-of-concept for telehealth IOP done right. Robby has explicit "take down Charlie Health" framing as the multi-year goal for [Huml Connect](../product/huml-connect).

## Details

### Operational moves worth understanding
1. **Region-then-state expansion ("Facebook playbook")** — picked 4 contiguous states at a time, certified clinicians under the highest-bar state's licensure, then filed paperwork in the other three. Same clinician serves all four states.
2. **Cohort grouping** — like-minded clients (age, acuity, primary diagnosis) grouped into a 6-week cohort that does not change
3. **No external contact between clients** — no name exchange, no contact info, only meet during sessions. Forces rapport-building inside the structured container.
4. **24-hour SUD admit** — bypasses traditional intake friction
5. **Insurance in-network from early days** — not the DTC trap [BetterHelp](betterhelp-teladoc) fell into

### Why the metrics dwarf traditional IOP
- Traditional IOP: 2–3 hrs/day × 3 days/week = 6–9 hours/week obligation, plus transit, plus dropping out is socially easy → ~50% completion
- Charlie Health: virtual, cohort-locked, no transit, structured arc → 92%+ show, 94%+ completion
- The retention compound is enormous; LTV per client is multiples higher

### What huml could borrow
- **Cohort grouping for alumni telehealth groups** — facilities running their own post-discharge groups should match clients into stable 6–12-week cohorts
- **License-aware clinician routing** — facility's existing W-2 clinicians can serve adjacent states with paperwork lift
- **Structured arc** — open-ended "alumni call when you need it" loses to a bounded, defined program
- **No-contact-outside-sessions** — counter-intuitive, but creates the in-session intimacy that makes telehealth work

### What huml does that Charlie Health cannot
- **Continuous biometric signal** — Charlie Health is session-based; huml is 24/7
- **Existing facility relationships** — Charlie Health is direct-to-consumer and competes *with* facilities; huml partners with them
- **Family-as-payer model** — Charlie Health is insurance-direct; huml's rev-share to facility is structurally different and politically advantaged

### Competitive risk
If Charlie Health adds wearable-based monitoring + alumni programs, they collapse huml's moat. huml's defense is the existing Kipu integration + facility relationships + the [post-discharge data ethics](../design/post-discharge-data-ethics) that make facility-partnered consent easier than Charlie Health's DTC model.

## UX Patterns Observed
- Stable cohort UI (same group every week)
- Tight session start/end rituals (no late entry, no early exit)
- Clinician-led, not peer-led groups
- Heavy use of structured group exercises rather than free discussion
- Strict separation between session and external contact channels

## What huml Could Borrow / Avoid
**Borrow:**
- Cohort matching algorithm for alumni groups
- Multi-state license paperwork playbook for facility partners
- 6-week structured arc as default Huml Connect cadence

**Avoid:**
- DTC marketing — huml's distribution is via facilities, not paid acquisition
- Treating telehealth as a replacement for biometric monitoring — it's complementary

## Related Pages
- [Huml Connect](../product/huml-connect) — the product modeled partially on Charlie Health
- [Hybrid Care Model](../design/hybrid-care-model) — broader market context
- [BetterHelp / Teladoc](betterhelp-teladoc) — DTC anti-pattern
- [LifeStance Health](lifestance-health) — W-2 clinician model
