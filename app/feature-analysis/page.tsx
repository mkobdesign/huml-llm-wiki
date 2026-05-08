import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Feature Priority Analysis — huml wiki",
};

type Priority = "Critical" | "High" | "Medium" | "Low";

const PRIORITY_COLOR: Record<Priority, string> = {
  Critical: "text-red-400 bg-red-400/10 border-red-400/20",
  High: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Medium: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  Low: "text-text-muted bg-bg-border/40 border-bg-border",
};

const CLINICIAN_FEATURES = [
  {
    title: "Compliance Triage Dashboard",
    summary:
      "A ranked, role-scoped view answering \"who do I call first today?\" Case managers at Emotion Wellness run a 9am daily review, pulling overnight anomalies and missed assessments to drive outreach. Without a ranked queue the job is manual scanning.",
    citation: "Case Manager entity — Emotion Wellness 9am pattern; Customer Pain Points design page",
    signals: ["PHQ-9 / GAD-7 non-completion", "Device wear-time gaps", "Assessment streak breaks"],
    priority: "Critical" as Priority,
    href: "/wiki/entities/case-manager",
  },
  {
    title: "Role-Routed Alert Digests",
    summary:
      "Ops leads need operational events (unpaired watch, cross-house transfer) — not clinical anomalies. Tracy at Alter Residential filtered all per-anomaly emails to trash within a week: a 0% read rate regardless of alert severity. The fix is structural: digest by role, push only for acute life-safety events.",
    citation: "Alert Fatigue design page; Tracy interview Apr 2025 — Residential Care Staff entity",
    signals: ["Watch sync failures", "Wear-time below threshold", "Census sync errors"],
    priority: "Critical" as Priority,
    href: "/wiki/design/alert-fatigue",
  },
  {
    title: "Medication-Event Overlay on Biometric Trends",
    summary:
      "NPs at Kiwi Recovery monitor SpO₂, HR, and HRV during MAT titration. A buprenorphine dose change on day 3 that correlates with an HRV drop is a different clinical question than a social-stressor HRV drop. Without time-aligned medication events on the trend chart, NPs cannot distinguish the two.",
    citation: "Nurse Practitioner entity — Kiwi Recovery pattern; SpO₂/Respiratory signal page; HRV signal page",
    signals: ["SpO₂ shifts (opioid sensitivity)", "HR spikes (stimulant/stabilizer dose)", "HRV trajectory through detox"],
    priority: "High" as Priority,
    href: "/wiki/entities/nurse-practitioner",
  },
  {
    title: "PHQ-9 / GAD-7 Co-Display with Biometrics",
    summary:
      "Validated assessments (PHQ-9: 88% sensitivity for MDD; GAD-7: 89% sensitivity for GAD) are the clinician-anchored baseline that gives biometric trends interpretive validity. A voice-affect trending down converging with a rising PHQ-9 is a high-confidence clinical story. Either alone is weaker.",
    citation: "PHQ-9 & GAD-7 Assessments concept page; Clinical Decision Support Framing concept page",
    signals: ["PHQ-9 score trajectory", "GAD-7 score trajectory", "Voice biomarker vs. self-report divergence"],
    priority: "High" as Priority,
    href: "/wiki/concepts/phq9-gad7-assessments",
  },
  {
    title: "Anomaly Polarity Disambiguation",
    summary:
      "\"Is this a good or bad spike?\" is the single most-cited case-manager pain point. An HRV increase can signal recovery or acute stress depending on context. Without directional labeling and clinical framing, case managers cannot triage confidently and either over-escalate or ignore.",
    citation: "Customer Pain Points design page; Case Manager entity",
    signals: ["HRV directional context", "HR trend labeling", "Sleep-change interpretation"],
    priority: "High" as Priority,
    href: "/wiki/entities/case-manager",
  },
  {
    title: "Discharge Readiness Flagging",
    summary:
      "Case managers formally flag discharge readiness based on engagement trends and outcome data. Huml's biometric stream should surface a composite readiness signal — stable HRV, consistent sleep regularity, assessment completion — as a discrete dashboard feature, not something the case manager manually infers from raw data.",
    citation: "Case Manager entity; Discharge Transition concept page; Post-Discharge 90-Day Window concept page",
    signals: ["PHQ-9 / GAD-7 trending scores", "Device wear compliance streak", "Sleep Regularity Index"],
    priority: "High" as Priority,
    href: "/wiki/concepts/discharge-transition",
  },
  {
    title: "Watch Pairing & Device Operations Console",
    summary:
      "Ops leads at residential facilities (Tracy: 36 clients across 6 houses, 4 pairing staff) need a dedicated device-ops surface: pairing status, battery level, sync health, and cross-house continuity. This is entirely separate from the clinical dashboard and currently produces daily friction that erodes trust in the product.",
    citation: "Residential Care Staff entity — Tracy interview Apr 2025; Watch Battery & Compliance Friction design page",
    signals: ["Pairing status per client", "Battery level", "Last sync timestamp", "House assignment"],
    priority: "Medium" as Priority,
    href: "/wiki/entities/residential-care-staff",
  },
  {
    title: "Cross-Episode Census Continuity",
    summary:
      "When a client steps down from one house to another, they currently vanish from the new house's census and must be re-added manually via a support ticket. This is an episode-boundary gap that breaks both clinical continuity and ops accountability simultaneously.",
    citation: "Residential Care Staff entity — Tracy interview; Episode-of-Care Boundary design page",
    signals: ["Episode handoff status", "Census sync across sub-facilities"],
    priority: "Medium" as Priority,
    href: "/wiki/entities/residential-care-staff",
  },
  {
    title: "Accreditation-Ready Documentation Export",
    summary:
      "Case managers document for Joint Commission and BSAS accreditation. Report formats need to align with state and accreditor requirements, not just internal analytics views. Current formats do not always map to accreditor expectations — creating manual re-formatting work at audit time.",
    citation: "Case Manager entity — accreditation responsibilities (Joint Commission, BSAS)",
    signals: ["Assessment completion rates", "Clinical contact logs", "Anomaly response documentation"],
    priority: "Low" as Priority,
    href: "/wiki/entities/case-manager",
  },
  {
    title: "Caseload Prioritization for Recovery Coaches",
    summary:
      "Recovery coaches in FQHC/post-discharge contexts need a ranked caseload view — not patient-by-patient browsing. The Community Clinic pilot centers \"Recovery Coach Acts\" as the downstream output of the entire monitoring pipeline. The dashboard must be mobile-first; coaches are rarely at desks.",
    citation: "Recovery Coach entity; Huml × Community Clinic Pitch Apr 2026; FQHC Deployment Context concept page",
    signals: ["Multi-signal deterioration composite", "Days since last contact", "Watch wear compliance"],
    priority: "High" as Priority,
    href: "/wiki/entities/recovery-coach",
  },
];

const PATIENT_FEATURES = [
  {
    title: "Personal Biometric Truth-Telling Instrument",
    summary:
      "The daily self-view of objective biometric data is the core mechanism of insight restoration for patients who minimize or lack insight into deterioration. In the Pathways case study, a client \"insisted he was fine\" while sleeping ~1 hour per night. Showing the patient their own sleep graph in a coach session was the mechanism that broke through denial.",
    citation: "Self-Report Insufficiency concept page; Huml × Community Clinic Pitch Apr 2026 — Pathways case",
    signals: ["Sleep duration graph", "HRV trend", "Activity baseline"],
    priority: "Critical" as Priority,
    href: "/wiki/concepts/self-report-insufficiency",
  },
  {
    title: "Sleep Regularity as Primary Patient-Legible Metric",
    summary:
      "Sleep timing variability is the most clinically powerful and behaviorally interpretable signal in the post-discharge stack. Conroy et al. (2022) found greater intraindividual sleep variability associated with 3.55× higher relapse odds. \"Your sleep schedule shifted by 2 hours this week\" is actionable without physiology literacy — patients and coaches can have this conversation immediately.",
    citation: "Conroy et al. (2022, PMC9086148) — OR 3.55; Sleep Quality & Regularity signal page",
    signals: ["Sleep Regularity Index", "Onset time drift", "Total sleep time variability"],
    priority: "Critical" as Priority,
    href: "/wiki/signals/sleep-quality-regularity",
  },
  {
    title: "Passive Monitoring as Self-Report Bypass",
    summary:
      "Three failure modes prevent reliable self-report in early relapse: conscious minimization (fear of consequences), active dishonesty, and absent insight (cognitive impairment from sleep deprivation itself prevents accurate self-monitoring). Passive biometric monitoring is the product's core design premise: if self-report were reliable, passive sensing wouldn't be necessary.",
    citation: "Self-Report Insufficiency concept page; Carreiro et al. (2020, PMC7197459) — stress 74.5%, craving 75.7%",
    signals: ["HRV (autonomic state, no input required)", "Sleep architecture", "GPS behavioral drift"],
    priority: "Critical" as Priority,
    href: "/wiki/concepts/self-report-insufficiency",
  },
  {
    title: "Voice Check-in & AI Sobriety Coach",
    summary:
      "Voice check-in is the daily engagement anchor for the post-discharge app — and the showcase moment at intake demos. Beyond recording, it is the surface for an AI-powered sobriety coach that communicates in natural language, responds to what the patient says, and uses conversational context alongside biometric data to assess wellbeing. Voice biomarker analysis runs passively on each recording: affect, pace, energy, and vocal stress markers are extracted without requiring the patient to answer clinical questions. When engagement drops — fewer check-ins, shorter recordings, declining voice energy — the system triggers proactive outreach rather than waiting for the patient to raise a flag. This collapses the gap between passive monitoring and active clinical contact.",
    citation: "Voice Check-in product page; Voice Biomarkers signal page; Residential Care Staff entity — Tracy interview (demo surface); Self-Report Insufficiency concept page",
    signals: ["Daily voice recording", "Natural language check-in response", "Affect / vocal stress biomarker", "Engagement streak", "Proactive outreach trigger on drop-off", "AI coach conversation log"],
    priority: "High" as Priority,
    href: "/wiki/signals/voice-biomarkers",
  },
  {
    title: "HRV Biofeedback / Intervention Surface",
    summary:
      "HRV is not only a monitoring signal — it is causally modifiable. Eddie et al. (2025, JAMA Psychiatry, n=115 RCT) showed wearable HRV biofeedback produced a 64% reduction in alcohol and other drug use days. Penzlin et al. (2019) confirmed that training to raise HRV reduces craving directly. This opens a product surface for intervention, not only detection.",
    citation: "Eddie et al. (2025, JAMA Psychiatry, PMID 41032322) — 64% AOD reduction; Penzlin et al. (2019); HRV signal page",
    signals: ["Real-time HRV biofeedback", "Breathing pacing exercises", "HRV improvement trend over time"],
    priority: "High" as Priority,
    href: "/wiki/signals/heart-rate-variability",
  },
  {
    title: "Craving and Stress Awareness Notifications",
    summary:
      "Wrist-worn sensors detected stress states at 74.5% accuracy and craving states at 75.7% accuracy in SUD patients (Carreiro 2020). The patient-facing product surface turns these detections into just-in-time awareness nudges — \"your body is showing signs of stress right now\" — with coping prompts, before the craving becomes overt and self-reported.",
    citation: "Carreiro et al. (2020, PMC7197459); Fairbairn et al. (2023, Addiction Biology) — HRV predicts subsequent use",
    signals: ["Real-time stress detection", "Craving pattern alerts", "Autonomic arousal notifications"],
    priority: "High" as Priority,
    href: "/wiki/research/carreiro-wearable-stress-craving-2020",
  },
  {
    title: "Client-Owned Data with Consent Portability",
    summary:
      "Post-discharge, facility staff consider it ethically inappropriate to retain access to a discharged client's PHI. \"They're not in our care anymore.\" The patient-owned app must hold biometric history as a personal asset the patient controls — not a continuation of facility surveillance. Data collected in-center transfers ownership to the patient at discharge.",
    citation: "Discharge Transition concept page — Tracy interview Apr 2025; Post-Discharge Data Ethics design page",
    signals: ["Consent state", "Data ownership transfer at discharge", "Opt-in sharing to recovery coach"],
    priority: "High" as Priority,
    href: "/wiki/concepts/discharge-transition",
  },
  {
    title: "Family Biometric Data Sharing",
    summary:
      "Family members are often the first to notice deterioration — and the last to have any data to act on. A consent-gated family view surfaces the patient's biometric trends and voice biomarker signals to designated loved ones: sleep regularity, HRV stability, activity patterns, and vocal affect shifts. This is not surveillance imposed by the facility; it is the patient choosing to share their recovery journey with people who care about them. For family members who feel shut out during early recovery, having access to objective signals — rather than relying on self-report from a person who may be minimizing — reduces anxiety and enables more supportive, less accusatory conversation.",
    citation: "Self-Report Insufficiency concept page — minimization failure mode; Family/Loved One entity; Discharge Transition concept page — post-discharge data ethics",
    signals: ["Shared HRV stability trend", "Sleep regularity summary", "Voice affect weekly summary", "Activity engagement score", "Consent / sharing permission state"],
    priority: "Medium" as Priority,
    href: "/wiki/entities/family-loved-one",
  },
  {
    title: "Warm Onboarding During the 72-Hour Discharge Window",
    summary:
      "The last 72 hours of residential stay is a high-emotion, ritually warm moment — rock-out group affirmations, staff-signed card at Alter Residential. Introducing the patient-owned app as \"yours to keep\" during this window converts the warmest residential moment into the entry point for post-discharge self-monitoring. It must be the patient's choice, not a facility mandate.",
    citation: "Discharge Transition concept page — Tracy interview Apr 2025; Huml Connect product page",
    signals: ["Onboarding completion rate", "Biometric baseline established pre-discharge"],
    priority: "High" as Priority,
    href: "/wiki/concepts/discharge-transition",
  },
  {
    title: "Meeting Attendance & GPS Accountability",
    summary:
      "Recovery coaches use geofencing/GPS to verify AA/NA meeting attendance — a recurring accountability ritual cited explicitly in the Community Clinic pilot deck. The patient-facing side frames this as shared accountability, not surveillance: the patient can see that their coach sees when they check in, making non-attendance a conversation rather than a consequence.",
    citation: "Recovery Coach entity — \"Meeting attendance verification. Geofencing in huml's deck explicitly supports this\"; GPS/Geolocation signal page",
    signals: ["Meeting location check-in", "Geographic stability", "Routine location patterns"],
    priority: "Medium" as Priority,
    href: "/wiki/entities/recovery-coach",
  },
  {
    title: "Self-Assessment (Standardized Instrument Style)",
    summary:
      "Structured self-assessments modeled after validated clinical instruments give patients a familiar, credible way to report their own state at regular intervals. Unlike open-ended check-ins, standardized-format questions (mood rating, craving intensity, daily functioning, sleep quality) produce scored outputs that trend over time and anchor the AI coach's conversational prompts. This bridges passive biometric data with structured subjective measure — the same pairing that makes PHQ-9/GAD-7 valuable as clinician anchors, applied to the patient self-view.",
    citation: "PHQ-9 & GAD-7 Assessments concept page — standardized instrument rationale; Self-Report Insufficiency concept page — limits of self-report; Clinical Decision Support Framing concept page",
    signals: ["Mood score (self-rated)", "Craving intensity rating", "Daily functioning score", "Trend vs. biometric baseline"],
    priority: "Medium" as Priority,
    href: "/wiki/concepts/phq9-gad7-assessments",
  },
  {
    title: "90-Day Post-Discharge Progress View",
    summary:
      "85% of SUD patients relapse, with the 90-day post-discharge window as the peak-risk corridor. A patient-facing progress view — \"Day 47 of 90\" with biometric stability trend — frames recovery as a finite, winnable phase with visible momentum. This reframes monitoring from passive surveillance into active self-efficacy.",
    citation: "Post-Discharge 90-Day Window concept page; Brower & Perron — sleep as universal relapse risk factor",
    signals: ["Days since discharge counter", "Stability trend composite", "Coach contact frequency"],
    priority: "Medium" as Priority,
    href: "/wiki/concepts/post-discharge-90-day-window",
  },
];

function FeatureCard({
  feature,
  rank,
}: {
  feature: (typeof CLINICIAN_FEATURES)[number];
  rank: number;
}) {
  const cls = PRIORITY_COLOR[feature.priority];
  return (
    <div className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3 hover:border-bg-border/80 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-mono text-text-muted w-5 shrink-0">{rank}.</span>
          <h3 className="text-sm font-semibold text-text-primary leading-snug">{feature.title}</h3>
        </div>
        <span className={`shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${cls}`}>
          {feature.priority}
        </span>
      </div>

      <p className="text-xs text-text-secondary leading-relaxed pl-7">{feature.summary}</p>

      <div className="pl-7 flex flex-col gap-1.5">
        <p className="text-[10px] text-text-muted font-medium uppercase tracking-wider">Key signals</p>
        <div className="flex flex-wrap gap-1.5">
          {feature.signals.map((s) => (
            <span key={s} className="text-[10px] text-text-secondary bg-bg-base border border-bg-border rounded-md px-2 py-0.5">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="pl-7 flex items-start justify-between gap-3 border-t border-bg-border pt-2">
        <p className="text-[10px] text-text-muted italic leading-relaxed">{feature.citation}</p>
        <Link
          href={feature.href}
          className="text-[10px] shrink-0 text-text-muted hover:text-brand-amber-light transition-colors underline underline-offset-2"
        >
          view
        </Link>
      </div>
    </div>
  );
}

export default function FeatureAnalysisPage() {
  return (
    <div className="px-8 py-10 pb-24 max-w-6xl mx-auto flex flex-col gap-12">
      {/* Page header */}
      <div className="flex flex-col gap-4 max-w-3xl">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">
            Product Analysis
          </span>
        </div>
        <h1 className="text-3xl font-bold text-text-primary tracking-tight leading-tight">
          Feature Priority Analysis
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed">
          Two distinct user populations, two fundamentally different product contracts. Clinicians and care staff need triage tools, role-appropriate alerts, and operational continuity. Post-discharge clients need passive monitoring that bypasses self-report limitations, behaviorally legible signal, and a product relationship that feels like self-empowerment — not surveillance. Each feature is grounded in published research or direct customer observation.
        </p>
        <nav className="flex flex-wrap gap-2 mt-1">
          {[
            { label: "Feature Breakdowns", href: "#features" },
            { label: "Mobile App Flows", href: "#flows" },
            { label: "Implementation & Process", href: "#process" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full bg-brand-amber text-bg-base hover:bg-brand-amber-light transition-colors shadow-sm"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Divider */}
      <div id="features" className="relative flex items-center gap-4 scroll-mt-6">
        <div className="flex-1 h-px bg-bg-border" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted whitespace-nowrap">
          Feature Breakdowns
        </span>
        <div className="flex-1 h-px bg-bg-border" />
      </div>

      {/* Two-column feature grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        {/* Clinician / Care Staff column */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" style={{ boxShadow: "0 0 6px #f59e0b" }} />
              <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">
                In-Recovery-Center — Clinicians & Care Staff
              </h2>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Case managers, NPs, ops leads, medical directors, recovery coaches. Heavy daily users of the facility dashboard. Pain centers on triage, role-routing, clinical signal clarity, and operational continuity of devices and census.
            </p>
          </div>
          {CLINICIAN_FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} rank={i + 1} />
          ))}
        </div>

        {/* Patient column */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" style={{ boxShadow: "0 0 6px #a78bfa" }} />
              <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400">
                Post-Discharge — Patient / Addict Client
              </h2>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Patients in the 90-day peak-relapse window. Structure is gone; triggers are back; self-report is unreliable. The product must bypass denial, build self-efficacy, and surface clinically meaningful signal without requiring physiology literacy.
            </p>
          </div>
          {PATIENT_FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} rank={i + 1} />
          ))}
        </div>
      </div>

      {/* ── UX User Flows divider ───────────────────────────────────────── */}
      <div id="flows" className="relative flex items-center gap-4 pt-4 scroll-mt-6">
        <div className="flex-1 h-px bg-bg-border" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted whitespace-nowrap">
          Mobile App — UX User Flows
        </span>
        <div className="flex-1 h-px bg-bg-border" />
      </div>

      {/* ── UX User Flows section ───────────────────────────────────────── */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h2 className="text-xl font-bold text-text-primary tracking-tight">UX User Flows — Post-Discharge Mobile App</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            One flow per patient-facing feature. Each flow names the trigger, the happy path, the key decision points, and the failure state to design for.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {[
            {
              feature: "Personal Biometric Tracker",
              trigger: "Patient opens app; patient sees \"My Data\", or coach has flagged a data anomaly;",
              flow: [
                "Land on personal dashboard — sleep graph, HRV sparkline, activity ring front and center",
                "Tap any signal → expanded trend view with plain-language annotation (\"Your sleep shifted earlier this week\")",
                "\"Share with coach\" CTA surfaces contextually when a notable deviation is visible",
                "Coach session view: side-by-side of biometric graph + patient's self-report from same period",
              ],
              failState: "Graph shows \"not enough data\" — design must explain why (watch not worn, sync gap) rather than showing a blank state that looks broken",
              priority: "Critical",
            },
            {
              feature: "Voice Check-in & AI Sobriety Coach",
              trigger: "Daily reminder (patient-set time); proactive push when engagement has dropped for 2+ days",
              flow: [
                "Tap mic → instant record start, no permission prompts after onboarding (permissions resolved at setup)",
                "Patient speaks naturally — no script, no forced questions. AI coach responds conversationally in text or voice",
                "Post-check-in: brief affect summary shown back (\"You sounded a bit flat today — anything going on?\")",
                "Voice biomarker extracted silently; stored alongside biometric data for trend analysis",
                "Engagement drop path: coach receives alert → in-app or SMS outreach with conversation starter seeded from last biometric anomaly",
              ],
              failState: "Cold-start mic failure (blank screen, permission denied) breaks the demo and the daily habit. Must resolve all permissions at onboarding and test the cold-start path explicitly",
              priority: "Critical",
            },
            {
              feature: "Anomolies (Craving & Stress Alert Focus)",
              trigger: "Wearable detects stress/craving physiologic signature; threshold deviation from personal baseline",
              flow: [
                "Push: \"Your body is showing signs of stress right now\" — not \"craving detected\" (avoidance of clinical language)",
                "Tap → in-app: biometric context (what spiked, compared to baseline), coping options",
                "Options: start HRV session, contact coach, call a friend, log what's happening",
                "If no action taken within N minutes: gentle follow-up, then coach is notified",
              ],
              failState: "False positive rate too high → patient mutes all alerts. Threshold must be personalized baseline deviation, not absolute value. Surface accuracy confidence with the alert",
              priority: "Critical",
            },
            {
              feature: "Family Biometric Data Sharing",
              trigger: "Patient grants family access (onboarding or settings); family member opens shared view",
              flow: [
                "Patient flow: Settings → Family Access → invite by email/phone → select signals to share (sleep, HRV summary, voice affect) → confirm",
                "Family app view: simplified dashboard — no raw numbers, only trend language (\"Stable this week\", \"Some disrupted sleep\")",
                "Family member gets weekly digest by default; can turn on anomaly alerts if patient permits",
                "Patient can revoke access at any time from Settings → instant effect",
              ],
              failState: "Family member over-interprets a data dip and confronts patient — copy and framing must coach family on how to use the data as a conversation opener, not an accusation",
              priority: "Critical",
            },
            {
              feature: "Passive Monitoring Setup & Wear Compliance",
              trigger: "Onboarding (day 1 post-discharge); watch not synced for >N hours",
              flow: [
                "Onboarding: pair watch → confirm first sync → show first data point appear live (trust-building moment)",
                "Daily: background sync requires no action — zero-friction passive state",
                "Wear reminder: gentle in-app nudge if no heartbeat data for >4 hours during waking window",
                "Sync gap recovery: detect gap, surface explanation, offer one-tap re-sync",
              ],
              failState: "Watch is off and patient doesn't notice — app must surface sync status passively in the corner of every screen, not just in a settings menu",
              priority: "Critical",
            },
            {
              feature: "Sleep Regularity Dashboard",
              trigger: "Daily background sync; morning push notification when sleep window shifted significantly",
              flow: [
                "Notification: \"Your sleep schedule shifted by 2 hours last night\" → taps into sleep detail",
                "Sleep detail: onset time, duration, regularity index vs. personal baseline (not population average)",
                "Week-over-week regularity strip — visual pattern, not just numbers",
                "Inline tip or AI coach prompt tied to the specific deviation (late onset vs. fragmented vs. short)",
              ],
              failState: "Patient dismisses all sleep notifications — notification copy must frame as insight, not alarm. Opt-down to weekly digest, never fully off",
              priority: "High",
            },
            {
              feature: "HRV Biofeedback Session",
              trigger: "Craving/stress alert fires; patient taps \"Calm\" from homescreen; scheduled daily session",
              flow: [
                "Entry: current HRV shown, context (\"Your HRV is lower than your usual baseline\")",
                "Session picker: 2-min / 5-min / 10-min breathing pace guided by live HRV feedback",
                "During session: animated breathing guide + real-time HRV line responding to pace",
                "Post-session: delta shown (\"HRV up 8ms\"), streak counter, optional coach share",
              ],
              failState: "HRV doesn't visibly respond during a short session — set expectation that HRV moves slowly; show trend over session not instant spikes",
              priority: "High",
            },
            {
              feature: "Onboarding — 72-Hour Discharge Window",
              trigger: "Staff initiates Huml Connect onboarding during discharge process (last 72 hrs of residential stay)",
              flow: [
                "Staff hands patient a phone with the app open — or sends a link during the rock-out group moment",
                "Patient creates account → app explains: \"This is yours. Your data. Your coach can only see what you share.\"",
                "Watch pairing: guided step-by-step, first sync confirmed before patient leaves facility",
                "Personal baseline established: first 24–48 hrs of data used to set individual thresholds",
                "Handoff: coach introduced in-app, first check-in scheduled for day 3 post-discharge",
              ],
              failState: "Patient skips onboarding during discharge rush — must be completable in under 5 minutes; most steps deferrable to day 1 at home with a resume-onboarding nudge",
              priority: "High",
            },
            {
              feature: "Meeting Attendance & GPS Check-in",
              trigger: "Patient is near a meeting location; scheduled meeting time approaching; manual tap",
              flow: [
                "Geofence arrival: passive detection when patient enters meeting venue → soft in-app acknowledgment (\"Looks like you're at your meeting\")",
                "Manual check-in option: patient taps to confirm attendance if geofence didn't fire",
                "Coach view: meeting attended/missed, streak, pattern over 30 days",
                "Non-attendance: no automated shaming — coach receives data point, initiates outreach with context",
              ],
              failState: "GPS drain on battery or false geofence triggers reduce patient trust in the feature — geofence must be opt-in and clearly explained at setup",
              priority: "Medium",
            },
            {
              feature: "Self-Assessment Check-in",
              trigger: "Weekly scheduled prompt (or AI coach suggests based on biometric pattern); patient-initiated",
              flow: [
                "3–5 short questions in standardized format: mood (1–10), craving intensity, sleep quality, stress level, daily functioning",
                "Takes <90 seconds — no open text required (optional note field at end)",
                "Score shown back immediately with trend (\"Your mood score is up from last week\")",
                "Score feeds into coach dashboard alongside biometric data — clinician sees convergence or divergence",
              ],
              failState: "Patient games the assessment (learned \"right\" answers) — scores should be shown alongside biometric data so divergence is visible to the coach without confronting the patient directly",
              priority: "Medium",
            },
            {
              feature: "90-Day Progress View",
              trigger: "Patient taps home screen progress ring; milestone reached (day 30, 60, 90)",
              flow: [
                "Home screen: persistent \"Day X of 90\" ring — always visible, always advancing",
                "Tap → full progress view: biometric stability trend over the window, coach contact log, milestone markers",
                "Milestone notifications: day 30, 60, 90 — celebratory, coach-triggered message attached",
                "Post-90: transition to alumni / maintenance view rather than hard stop",
              ],
              failState: "Counter resets after a relapse — must decide product policy: does a relapse restart the 90-day clock? How is this communicated without shame? Needs a defined design pattern",
              priority: "Medium",
            },
          ].map((flow, i) => {
            const priorityColor: Record<string, string> = {
              Critical: "text-red-400 bg-red-400/10 border-red-400/20",
              High: "text-amber-400 bg-amber-400/10 border-amber-400/20",
              Medium: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
            };
            return (
              <div key={flow.feature} className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-text-muted w-5 shrink-0">{i + 1}.</span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-1">User Flow</p>
                      <h3 className="text-base font-bold text-text-primary leading-snug">{flow.feature}</h3>
                    </div>
                  </div>
                  <span className={`shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${priorityColor[flow.priority] ?? ""}`}>
                    {flow.priority}
                  </span>
                </div>

                <div className="pl-7 flex flex-col gap-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">Trigger</p>
                  <p className="text-xs text-text-secondary leading-relaxed">{flow.trigger}</p>
                </div>

                <div className="pl-7 flex flex-col gap-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">Happy Path</p>
                  <ol className="flex flex-col gap-1.5">
                    {flow.flow.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                        <span className="shrink-0 mt-0.5 text-[10px] font-bold text-text-muted w-4">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pl-7 flex flex-col gap-1 border-t border-bg-border pt-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-red-400/70">Failure State to Design For</p>
                  <p className="text-xs text-text-muted leading-relaxed italic">{flow.failState}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Process section divider ─────────────────────────────────────── */}
      <div id="process" className="relative flex items-center gap-4 pt-4 scroll-mt-6">
        <div className="flex-1 h-px bg-bg-border" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted whitespace-nowrap">
          Implementation & Process — Jenna
        </span>
        <div className="flex-1 h-px bg-bg-border" />
      </div>

      {/* ── Process section ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-3xl">
          <h2 className="text-xl font-bold text-text-primary tracking-tight">Process Gaps & Implementation Needs</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Notes from Jenna (VP Implementation). These surface structural problems between sales, pre-sales, and implementation — plus the short- and long-term product needs for the outpatient / post-discharge app.
          </p>
        </div>

        {/* Three callout cards: main takeaways */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Sales → Implementation gap",
              color: "text-red-400",
              dot: "bg-red-400",
              glow: "#f87171",
              body: "Sales and pre-sales are not passing along the information Jenna needs before handoff. She wants either a structured handoff call or a document / questionnaire she can reference later — and is being put in the position of resetting unrealistic expectations after the sale has already closed.",
            },
            {
              label: "Oversold capabilities",
              color: "text-amber-400",
              dot: "bg-amber-400",
              glow: "#f59e0b",
              body: "Lumina expected capabilities Huml does not currently support: live biometric monitoring during detox, real-time patient location / Sirqul functionality, and floor-plan work that was not in contract scope. Expectation mismatches are landing on Jenna to resolve post-sale.",
            },
            {
              label: "Non-scalable ops patterns",
              color: "text-cyan-400",
              dot: "bg-cyan-400",
              glow: "#06b6d4",
              body: "Current implementation relies on text-based customer communication, in-person setup work, and repeated calls to correct expectation mismatches — none of which scale with a growing customer base. Jenna also needs a plain-language Sirqul guide; Robbie likely needs the same.",
            },
          ].map(({ label, color, dot, glow, body }) => (
            <div key={label} className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${dot}`} style={{ boxShadow: `0 0 6px ${glow}` }} />
                <span className={`text-xs font-bold uppercase tracking-wider ${color}`}>{label}</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Product / workflow ideas + framing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-text-primary">Proposed Sales → Implementation Workflow</h3>
            <p className="text-xs text-text-muted leading-relaxed">
              A stronger pre-sales discovery process should collect Jenna&apos;s required questions up front, then flow automatically into her handoff doc.
            </p>
            <ol className="flex flex-col gap-2 mt-1">
              {[
                "Sales asks required discovery questions during pre-sales call",
                "Call transcript / recording is captured and processed",
                "Answers are automatically filled into Jenna\\'s structured handoff doc",
                "Jenna receives the completed doc before her first implementation call",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-text-secondary">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-bg-base border border-bg-border text-[10px] font-bold text-text-muted flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-text-primary">Jenna&apos;s Core Product Framing</h3>
            <blockquote className="border-l-2 border-brand-amber/40 pl-4 py-1 my-1">
              <p className="text-sm text-text-primary italic leading-relaxed">
                &ldquo;Huml helps staff build trust with clients using objective data.&rdquo;
              </p>
            </blockquote>
            <p className="text-xs text-text-secondary leading-relaxed">
              The product helps staff start better conversations, compare what clients report feeling with what the data shows, and support recovery with more context. This is the implementation-side framing — grounded in the therapeutic relationship, not in clinical monitoring.
            </p>
            <p className="text-xs text-text-muted leading-relaxed">
              Aligns with <span className="text-text-secondary">Self-Report Insufficiency</span> concept: the data isn&apos;t used to catch patients in a lie — it&apos;s used to open a conversation that self-report alone couldn&apos;t start.
            </p>
          </div>
        </div>

        {/* Outpatient / post-discharge app needs */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-text-primary">Outpatient / Post-Discharge App Needs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Shorter Term</span>
              </div>
              <ul className="flex flex-col gap-2">
                {[
                  "Watch must work reliably and consistently — no dead zones or sync failures",
                  "Facility continues receiving updates and alerts after client discharge",
                  "Anomaly alerts are visible and actionable in the clinician view",
                  "Clinician-to-client messaging is supported in-product",
                  "Clients can complete check-ins and report wellbeing from the app",
                  "App surfaces support resources or virtual check-in options",
                  "Clinicians can proactively reach out based on biometric data — not just scheduled calls",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                    <span className="shrink-0 mt-1.5 w-1 h-1 rounded-full bg-bg-border" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-bg-border bg-bg-surface p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-text-muted shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted">Longer Term</span>
              </div>
              <ul className="flex flex-col gap-2">
                {[
                  "Alumni interaction and longer-term engagement beyond the 90-day window",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
                    <span className="shrink-0 mt-1.5 w-1 h-1 rounded-full bg-bg-border" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-text-muted leading-relaxed mt-2 border-t border-bg-border pt-3">
                Longer-term engagement patterns — alumni groups, maintenance-phase monitoring, peer connection — are consistent with the post-discharge product arc described in the Recovery Coach and Discharge Transition wiki pages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
