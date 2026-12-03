# Experimentation Plan

> **Module 5 · ★ Deliverable 5.** Repo file `05-experimentation/experimentation-plan.md` — part of your submission.
> Do the lab in the **Module 5 · Exercise Guide** (linked from the Module 5 deck), then click **⬇ Download .md** — it saves as this exact file. Commit it here.
> It becomes the **Experimentation Plan** slide of your Module 6 final deck.

## Overview

Validate the bet with a 4-week pilot (Now = B1, B6, B11, 3 accounts, including the at-risk major account) before scaling, then a 12-week decision window with a week-6 check-in. Everything below is carried over from `03-analytics/hypothesis-and-metrics.md`; all targets and thresholds are hypotheses to agree with the team. Prototype tests (`04-roadmap/Routelogic Prototype/tests.html`) check behaviour only and are not experiment results.

## What you're testing

| Element | Detail |
|---|---|
| Hypothesis under test | Simplifying everyday dispatch work moves coordinators off phone and WhatsApp, cutting daily time lost to workarounds by 35% (hypothesis). |
| Experiment design (A/B, etc.) | Pilot cohort with the new flows vs a control group of coordinators; baseline captured before the pilot, then weekly. Time-and-motion study or self-reported time diary with 6-8 pilot coordinators (proposed). Proxy: calls or WhatsApp messages per route change. |
| Primary metric | Average daily time lost to manual workarounds per coordinator: 31 min → ≤20 min (hypothesis). |
| Guardrail metric | Manager Reporting CSAT ≥4.2 (baseline 4.5); coordinator Core Dispatch CSAT ≥4.1; required compliance checks stay 100% complete (no baseline yet). |
| Decision rule (ship / kill / pivot) | Ship/scale if the target is met and no guardrail is breached; pivot if the improvement is under about 15%; kill if there is no improvement by week 12 (all hypotheses). |

## Findings & decision _(after running it)_

Not run yet. No pilot data exists; do not present any result as measured. Open question to validate in the pilot: how often weak signal blocks in-app confirmation (assumption, no repo evidence).
