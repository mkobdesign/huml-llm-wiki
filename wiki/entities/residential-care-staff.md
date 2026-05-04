---
type: user-role
tags: [user-role, residential, operations, ops-lead, non-clinical, alter]
sources: ["Tracy interview Apr 2025", "Tracy follow-up Apr 16 2025"]
last-updated: 2025-04-16
---

# Residential Care Staff (Ops Lead)

## Summary
Residential care staff (ops lead variant) are **non-clinical operations staff** at residential SUD facilities who run the day-to-day mechanics of Huml deployment: pairing watches to new intakes, supervising the staff who charge them, distributing reports, demoing the product to new clients, and triaging Huml-Kipu issues to the customer success contact at huml. They are not therapists, not nurses, not clinicians — and they are the ones who actually use Huml's admin surfaces every day.

The canonical example is Tracy at Alter Residential, who runs Huml across six houses (San Diego + San Juan + step-down locations) with ~36 active clients and a small team of four people who pair watches. Her relationship to clinical alerts is mediated: she sees herself as the *operator*, not the *responder* — clinical anomalies belong to "the particular client's therapist," not to her. This role boundary is the missing mental model in Huml's current notification design.

## Details

### Daily responsibilities (per Tracy)
- Pair watches to new intakes via Kipu sync
- Supervise floor/BHT staff who charge watches at morning meds and dinner
- Pull and present reports to clients (uses sleep + HR reports as conversation prompts)
- Demo Huml to new clients at intake (voice check-in is the showcase moment)
- Triage Huml ↔ Kipu sync issues — re-hit sync, then escalate to Jenna at huml
- Run wear-compliance reminders across the houses
- Hand off escalation/clinical interpretation to therapists and clinicians

### What they care about
1. **Operational continuity** — watches paired, charged, worn, syncing
2. **Demo-worthiness** — does the product look good when a new client first sees it?
3. **Client comfort** — won't force compliance; respects refusals as client rights
4. **Cross-house tracking** — when clients step down to another house, do they still show up in the right census?
5. **Email volume management** — already drowning in non-Huml email

### What they explicitly do NOT want
- Real-time per-anomaly emails for every patient
- Continued access to discharged clients' data (ethical line)
- To force watches on clients who refuse
- Clinical interpretation responsibility — "that's the therapist's job"

### What works for them in current Huml
- Kipu-tab embedding — zero context-switch cost
- Easy pairing flow — "super easy. I have four people pair watches for all six houses."
- Sleep + HR reports as client-facing artifacts
- Direct line to Jenna for sync issues

### What breaks for them
- Per-anomaly email volume → filtered to trash
- Battery life → twice-daily charging ritual
- Voice check-in cold-start → demos fail
- Cross-house transitions → clients lost from new-house census, must email Jenna
- Mood/voice biomarker score has no face validity for monotone clients
- "Not enough data" appearing on temp/SpO₂ even after long wear → looks broken to clients

### Position in escalation chain
- **Below them (in scope)**: floor staff / BHTs who do charging and physical handoffs
- **Peers**: alumni coordinator (single person at Alter, runs monthly groups)
- **Above them (in clinical responsibility)**: therapists, nurses, [medical director](./medical-director)
- **External**: huml VP Implementation (Jenna) is their personal escalation node

## huml Relevance
This role is Huml's **most active power user surface** at residential customers and the role most affected by current product friction. Designs that ignore the ops-lead role — particularly notification routing, demo flows, and cross-episode continuity — silently fail the customer relationship even when the clinical product is fine. The redesign of [Anomaly Email Alerts](../product/anomaly-email-alerts), [Episode-of-Care Boundary](../design/episode-of-care-boundary), and [Voice Check-in](../product/voice-check-in) are all primarily fixes for this role.

The role also has gatekeeper authority on adoption: an ops lead who has filtered Huml to trash is unlikely to advocate for new Huml features internally, regardless of clinical merit.

## Related Pages
- [Tracy Interview](../research/tracy-alter-interview-2025-04) — canonical example
- [Anomaly Email Alerts](../product/anomaly-email-alerts) — primary friction surface
- [Voice Check-in](../product/voice-check-in) — demo surface they own
- [Kipu Integration](../product/kipu-integration) — primary work surface
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — daily pain
- [Episode-of-Care Boundary](../design/episode-of-care-boundary) — cross-house transition pain
- [Alert Fatigue](../design/alert-fatigue) — role-routing implication
- [Medical Director](./medical-director) — economic buyer above this role
- [Case Manager](./case-manager) — adjacent role with different responsibilities
