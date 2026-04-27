# huml Health Wiki — Schema

## Domain Context

huml Health is a recovery-focused health tech platform for patients in addiction recovery (SUD — substance use disorder). It uses Samsung Galaxy Watch wearables, AI, and voice biomarkers to passively monitor patients. The platform:

- Builds **personalized biometric baselines** per patient
- Runs **anomaly detection** across HRV, heart rate, sleep stages, skin temperature, steps, and voice biomarkers
- **Flags relapse risk** before it happens
- Surfaces signals to **clinicians and recovery coaches** via a care team dashboard
- Delivers **daily wellness reports** to patients via a mobile app

This wiki is the design memory for huml Health UX research and product development. It synthesizes research sources, analogous products, clinical literature, and design insights into a queryable, cross-linked knowledge base.

---

## Entity Types & Paths

| Type | Description | Path |
|---|---|---|
| `signal` | A biometric/behavioral signal monitored by the platform | `signals/<name>.md` |
| `user-role` | A user type who interacts with the platform | `entities/<name>.md` |
| `product-surface` | A UI surface or feature within the huml product | `product/<name>.md` |
| `clinical-concept` | A clinical/medical concept relevant to addiction recovery | `concepts/<name>.md` |
| `analogous-product` | A competitor or inspiration product analyzed for UX patterns | `analogous/<name>.md` |
| `research-finding` | A synthesis from an academic paper, study, or article | `research/<name>.md` |
| `design-insight` | A UX pattern, principle, or synthesis from primary research | `design/<name>.md` |

---

## Page Format

Every wiki page must use this structure:

```markdown
---
type: <entity-type>
tags: [tag1, tag2, tag3]
sources: ["Source title or URL"]
last-updated: YYYY-MM-DD
---

# Page Title

## Summary
One to two paragraph synthesis. Must be self-contained — readable without other context.

## Details
Main body. Use sub-sections as needed. Be specific and concrete.

## huml Relevance
How this page applies specifically to huml Health's product, design, or clinical context.

## Related Pages
- [Page Title](relative/path) — reason for connection
```

---

## Signal Pages — Additional Sections

Signal pages should also include:

```markdown
## Clinical Significance in Recovery
What does an anomaly in this signal indicate for someone in SUD recovery?

## Baseline & Anomaly Detection Notes
How is a baseline established? What constitutes a meaningful deviation?
```

---

## Analogous Product Pages — Additional Sections

```markdown
## UX Patterns Observed
Specific patterns, UI conventions, or design decisions worth noting.

## What huml Could Borrow / Avoid
Direct UX recommendations based on the analysis.
```

---

## Research Finding Pages — Additional Sections

```markdown
## Methodology
Study type, sample size, duration, population.

## Key Finding
The main result, with statistical significance if available.

## Limitations
Sample bias, methodology gaps, generalizability issues.
```

---

## Naming Conventions

- File names: `lowercase-hyphenated`, e.g. `heart-rate-variability.md`
- Use the full name, not acronyms as primary (prefer `heart-rate-variability` over `hrv`)
- Analogous products: `company-product-name.md`, e.g. `withings-health-mate.md`
- Research: `topic-year.md` or `author-topic-year.md`, e.g. `hrv-relapse-prediction-2023.md`

---

## Cross-Linking

- In Related Pages: `[Page Title](relative/path-without-extension)`
- Inline: `[HRV](../signals/heart-rate-variability)` when first mentioning a concept with its own page
- Cross-link generously — this is the primary navigation mechanism

---

## Quality Standards

- Every Summary must stand alone as a query answer
- Research findings must cite the source in frontmatter
- Analogous product pages must describe specific UX patterns, not just product descriptions
- Design insights must explicitly connect to huml's context
- Minimum 2 Related Pages links per page
- Prefer synthesis over transcription — extract meaning, not raw content
