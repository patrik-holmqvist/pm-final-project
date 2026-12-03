# Experimentation Plan

> **Module 5 · ★ Deliverable 5.** Repo file `05-experimentation/experimentation-plan.md` — part of your submission.
> Do the lab in the **Module 5 · Exercise Guide** (linked from the Module 5 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Experimentation Plan** slide of your Module 6 final deck.

## Overview

**Scope: B1 One-Click Compliance Checklist only.** B6 and B11 come later and are not tested here. No A/B test or user experiment has been run (teacher instruction), so there are **no experiment results**. The evidence so far is the Module 3 baseline, the working prototype (behaviour tests only) and an analytical estimate in [`desk-validation.md`](desk-validation.md) (keystroke-level model, no user data). The real next step is a 4-week pilot at 3 accounts, including the at-risk major account, with a go/no-go review at week 6 and week 12 of the 12-week plan (dates to be set once the pilot start is agreed). All targets and thresholds are hypotheses.

## What you're testing

| Element | Detail |
|---|---|
| Hypothesis under test | B1 (pre-filled, one-screen compliance with validation) cuts compliance time from 14.6 to ≤5 min and, with it, daily time lost to workarounds by 35% (31 → ≤20 min) (hypothesis). |
| Experiment design (A/B, etc.) | Pilot cohort using B1 vs a control group of coordinators; baseline captured before the pilot, then weekly. Time-and-motion study or self-reported time diary with 6-8 pilot coordinators (proposed). Proxy: calls or WhatsApp messages per route change. |
| Primary metric | Average daily time lost to manual workarounds per coordinator: 31 min → ≤20 min (hypothesis). |
| Guardrail metric | Manager Reporting CSAT ≥4.2 (baseline 4.5); coordinator Core Dispatch CSAT ≥4.1; required compliance checks stay 100% complete (no baseline yet). |
| Decision rule (ship / kill / pivot) | Ship/scale if the target is met and no guardrail is breached; pivot if the improvement is under about 15%; kill if there is no improvement by week 12 (all hypotheses). |

## Findings & decision _(after running it)_

- **Pilot: not run.** No pilot data exists; do not present any result as measured.
- **Desk validation (done, analytical estimate):** about 46 s manual (assumed) vs about 20 s prototype flow, 0 keystrokes and 0 screen switches vs about 52 and 6. This is not an A/B test and does not validate 14.6 → ≤5 min. See [`desk-validation.md`](desk-validation.md).
- **Decision:** go/no-go at the week-6 and week-12 reviews, owned by the launch lead (a fictional placeholder in `06-launch/gtm-and-dashboard.md`).
- **Open question for the pilot:** how often weak signal blocks in-app confirmation (assumption, no repo evidence).
