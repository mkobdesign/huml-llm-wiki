---
type: research-finding
tags: [customer-feedback, sales, kipu, erissa, operators, objections, pilot-demand]
sources: ["What Customers Said About Hummel at Kipu — Pulled from Kipu conference and Erissa Health call transcripts, Apr 23-24, 2026"]
last-updated: 2026-04-29
---

# What Customers Said About Huml at Kipu (Apr 2026)

## Summary
A structured synthesis of operator reactions to Huml across the Kipu Customer Event (Apr 22–23, 2026) and an Erissa Health follow-up call (Apr 24). Captures what landed, what raised objections, and the pipeline of demo requests that followed. The document is the most authoritative single record of how treatment-center operators currently perceive Huml's value props in market.

The four entry points that landed hardest: **(1) the locked-down device story**, **(2) group-attendance fraud detection** (an unprompted use case from an OTP operator), **(3) the [AMA prediction](../product/ama-prediction) volatile-pattern signal**, and **(4) objective biometric data as a counter to AI-driven payer denials in UR**. The four deal-breakers operators surfaced first: **EHR integration outside Kipu**, **HIPAA/PHI compliance posture**, **watches walking off**, and **battery life**.

## Methodology
Field-note synthesis from six recorded conversations across the Kipu conference (Jay opening conversation, Salesforce integration planning session, Birds-of-a-Feather table, AI speaking panel, Drew LaBoon panel, therapeutic-alliance discussion) plus the Erissa Health (Brian) call. Roughly 200–250 attendees in the broader event population; ~25–30 named operators captured here. Not a structured interview study — this is sales-discovery synthesis.

## Key Finding
### What landed (in observed order of strength)

1. **The locked-down device.** Pennsylvania commercial CEO's first concern (theft/resale) was fully neutralized once Robby explained the watch behaves like a locked iPhone and walked through the AMA → Facebook Marketplace recovery scenario. The Kentucky/Ohio/VA/IN Medicaid operator independently latched onto "can't jailbreak it, can't trade it for drugs." This is the single biggest objection-to-comfort flip in the corpus.
2. **Group-attendance fraud audit (unprompted).** OTP operator at Birds-of-a-Feather: *"We've had some locations where patients are not in group but they're in the group notes. That's exactly some fraud going on. Is that something you audit against the group notes?"* This use case was not in the deck. It is now a leading entry point.
3. **AMA prediction with 120 datapoints.** The volatile-pattern signal (good day / bad day / good day / bad day) outperformed monotonic-decline framings. See [AMA Prediction Algorithm](../product/ama-prediction).
4. **Objective data for UR fights.** Pennsylvania CEO and Pathway/New Freedom panelists agreed payers are using AI to deny — biometric data is the counter. Resonated with everyone running commercial cases.
5. **Tailored individual baselines.** Operators spontaneously contrasted Huml's per-patient baseline against Aura's demographic grouping ("feels lazy").
6. **Family-paid alumni with rev-share back to the center.** Brian (Erissa) called this *"the most interesting path post-pilot."* IOP operator: *"Yeah, no, that's very cool."* Winning frame: lower CAC for re-admissions. See [Huml Connect](../product/huml-connect).
7. **Continuous narrative for billing consistency.** Inconsistent provider/BHT/nurse notes was Jay's opening complaint at the conference. The audit-trail framing pulled hard.
8. **Kipu integration.** Confirmation that ~half of customers don't open the standalone Huml dashboard — they consume Huml inside [Kipu](../product/kipu-integration). Operators heard this and validated the architectural call.
9. **Personal proof — Robby's sister's story.** Treated by every counterparty as the why-they-trust-you anchor. Brian closed the Erissa call with *"best wishes with your sister."*

### Pain points operators surfaced (independent of Huml)

- **Census/admissions is the #1 problem.** PA CEO: *"People not coming in."* Denver outpatient owner (140 clients): *"Client acquisition. Today. Like, today, client acquisition. I've had a revolving door of admission people over the last three years."* Brian (Erissa): client acquisition is downstream of payer pressure.
- **Inconsistent documentation across roles.** Provider, BHT, nurse all write different notes; UR can't reconcile. Strongest natural pull-through to Huml's continuous-narrative pitch.
- **Documentation time eating clinical hours.** Jay: 8-hour clinical day + 3 hours charting. Kara: AI vendors claim 50–62% reduction at maturity.
- **Alumni programs are loose or nonexistent.** Brian: *"It's pretty loose. We have been using [Sober Sidekick](../analogous/sober-sidekick). That's probably as close to a discharge network as we have."* PA CEO had no program. IOP operator just turned on Dazzlers alumni follow-ups same day.
- **Peer programs are hard to scale.** Denver operator shut down 25 peer orgs because it "got out of hand." Arkansas peer system struggling.
- **LOS & reimbursement pressure.** Karina: 2026 contracts being slashed in half. Drew LaBoon: tracking AR > 90 days and cost-per-reimbursement weekly.
- **Front-door errors.** Drew: 60–85% of errors happen at intake; 20–25% are eligibility issues. Half the room still uses manual benefits trackers.
- **Older patients see surveillance, not support.** Recurring across multiple conversations: anyone over ~45 starts with "the government is watching me." Younger generation fine with it.
- **Detox vitals can't be replaced.** PA CEO asked if Huml could replace nursing vitals in detox. No (not FDA-approved). Recurring "what-if."
- **Group census drops in virtual IOP.** Patient-safety concern when groups exceed what one therapist can see on Zoom/Teams. Different problem set than residential.
- **Sober living verification gap.** Robby's sister's case (sober-living house mother questioning attendance) resonated because operators can't verify their own outpatient attendance reliably.
- **Gambling addiction wave is coming.** Operators agreed but no one has infrastructure for it. See [Gambling Addiction Expansion](../concepts/gambling-addiction-expansion).

### Deal-breakers raised first
- **EHR integration outside Kipu.** Erissa runs Net Smart MyAvatar NX — Brian flagged the integration gap as a potential deal-breaker. Multiple EMRs surfaced in Russell's keynote. Recurring blocker outside Kipu.
- **Compliance and HIPAA.** Catherine called Arizona "the wild west of compliance." Nick: no QSOA with Anthropic, all PHI must be de-identified. Compliance fear pushes operators toward in-EMR AI rather than standalone tools.
- **Watches walking off.** First concern operators raise. Huml's stat (4 lost out of 300+, locked-down so unsellable, Facebook Marketplace recoverable) reassures but the question always comes.
- **Battery life.** Apple Watch users flag battery as a barrier; Samsung 24–36hr answer + charging routine handles it but the question is recurring. See [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction).

### Demo pipeline (post-conference, week of Apr 27)
Demos requested or scheduled:
- **Granite Wellness Centers** — Jessica Alderson (Compliance Mgr), email 4/27
- **Teen Tree** — Patrick Buehl (CEO), 10-bed teen residential, demo 4/29
- **Pinnacle Treatment Centers** — Kiran Adigopula (CIO), email 4/28
- **Solace Treatment Center** — Sam Morales, 180-bed census, 6 residential, all levels of care, CEO loves tech, liked automated assessments
- **Discovery Behavioral Health** — Tina Hernandez (AVP IS), Kimberly Truong (Clinical Systems Mgr) — demo Mon May 4
- **Apex Recovery** — Asheley Evetts (Ops Mgr), "data nerd, liked the biometrics," texted 4/27
- **Arkview Behavioral Health** — Lawrence Weiss (CEO), 60-bed PA residential, main concern theft, biggest problem retention, **interested in pilot of 20**
- **Jaywalker Lodge** — Mike Jones (Sys Admin)
- **McLeod Centers for Wellbeing** — Lindsay Blackmon (Sr Dir Strategy), NC adolescent, looked into ObservSmart, liked group location tracking, taking slide deck to mgmt
- **Brooks Healing** — Brandon Bouldin (CMO), Nashville, likes biometrics → Kipu BI
- **Desert Recovery Centers** — Tyler Scoffield (CFO), liked the increase in UR days framing
- **Mile High Recovery** — Ozzie Cabral (CD), Shay Buffamoyer (Billing), John Rogers (PM) — there for Kipu BI
- **Continuum Recovery of Colorado** — Matt Lopez (CEO/Founder), demo May 11
- **Ryse Wellness** — Veronica Anderson (CPD), uses Care Predictor
- **Plugged in Recovery** — Scott Zielinski (CXO)

11 hot demo leads is consistent with the conference summary. Pilot interest from Arkview at 20 watches is a notable concrete commitment.

## Limitations
- Sales-discovery synthesis, not a structured study; observer (Robby/team) is the seller, which biases what gets recorded as "landed."
- Population is self-selected toward operators who already attend Kipu and have engaged with adjacent tech — not representative of long-tail SUD providers.
- Post-event recall over 2 days; demo intent is not the same as closed-won.
- Conversion of "liked" reactions to actual contracts is unproven (only Arkview gave a concrete pilot number).

## huml Relevance
This is the canonical "voice of customer" record for the current sales motion. Implications:

1. **Reorder the deck.** Lead with locked-down device + group-attendance fraud audit + AMA prediction + objective-data-for-UR. These four landed. Most demos still open with biometrics-first; operators care about device safety and revenue defense first.
2. **Build the EHR integration roadmap publicly.** "Outside-Kipu" EMRs (Net Smart MyAvatar NX, others) are surfacing as deal-breakers. A published integration roadmap or a clean abstraction layer will unblock multi-EMR accounts.
3. **Address theft and battery in the first 5 minutes.** Operators raise both unprompted; rehearsed answers (4/300, locked iPhone, Samsung 24–36hr + nightly charging routine) work but must be delivered confidently.
4. **Group-attendance audit deserves its own product brief.** Unprompted demand from an OTP operator + spontaneous endorsement of GPS group-location tracking from McLeod = a real wedge. See [Group Attendance Fraud Audit](../product/group-attendance-fraud-audit).
5. **Census/admissions is the #1 operator pain.** Huml does not directly solve admissions, but the AMA-prevention + UR-defense + family-paid-alumni framing repositions Huml as a *retention/revenue* tool, which is closer to the operator's actual P&L pain. See [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales).
6. **Generational surveillance gap is a real adoption risk.** 45+ patients perceive the watch as government surveillance. Patient-side onboarding scripts and consent UX should explicitly counter this — the locked-down device story is the comfort frame here too. See [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing).
7. **The sister story is the trust anchor.** It works as personal proof of mission. Operationally: keep Robby in early-stage discovery calls; train AEs on a non-Robby version of the same anchor (or substitute another team-member's lived-experience story).

## Related Pages
- [Kipu Customer Event — April 22–23, 2026](kipu-conference-2026-04) — the parent event for most of this feedback
- [B2B Treatment Center Sales Motion](../design/b2b-treatment-center-sales) — the sales motion this feedback informs
- [AMA Prediction Algorithm](../product/ama-prediction) — the volatile-pattern signal that landed
- [Kipu Integration](../product/kipu-integration) — operators validated this as the right call
- [Huml Connect](../product/huml-connect) — family-paid alumni rev-share landed as "most interesting path post-pilot"
- [Watch Battery & Compliance Friction](../design/watch-battery-compliance-friction) — recurring deal-breaker
- [Group Attendance Fraud Audit](../product/group-attendance-fraud-audit) — the unprompted use case
- [Locked-Down Device Story](../design/locked-down-device-story) — single biggest objection-to-comfort flip
- [EHR Integration Beyond Kipu](../design/ehr-integration-beyond-kipu) — the recurring deal-breaker
- [Census & Admissions Pain](../concepts/census-admissions-pain) — operator's #1 P&L pain
- [Surveillance vs. Support Framing](../design/surveillance-vs-support-framing) — generational adoption risk
- [Sister Story as Trust Anchor](../design/sister-story-trust-anchor) — emotional anchor pattern
- [Customer Pain Points — Treatment Center](../design/customer-pain-points-treatment-center) — adjacent operator-pain synthesis
