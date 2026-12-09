# Experimentation Plan (Module 5)

Status: planned, no results. No experiment or pilot has been run, and every target and threshold below is a hypothesis. The 4-week pilot of B1 is a directional test, not a powered one (see Sample size per arm).

## Get your documents ready
- **From Module 3: your hypothesis sentence:** Based on coordinators losing 31 min/day to workarounds (up from about 9) and compliance taking 14.6 min against a 3.0 min benchmark, plus dispatcher reports of 8-15 min reassignment lags and 20-60 min stale status (both unverified), I believe removing the admin work around dispatch, starting with a one-click compliance checklist (B1), for dispatchers and fleet coordinators will move them off phone and WhatsApp, as measured by a 35% cut (31 to 20 min or less) in daily time lost. I will protect manager Reporting CSAT (floor 4.2) and Core Dispatch CSAT (4.1) and make a go/no-go decision after a 4-week pilot and a 12-week review.
- **From Module 3: your primary success metric and guardrail metric:** Primary: daily time lost to workarounds per coordinator, 31 min to 20 min or less. Guardrails: manager Reporting CSAT at 4.2 or above (baseline 4.5), coordinator Core Dispatch CSAT at 4.0 or above (baseline 4.1, investigate at 4.05).
- **From Module 4: the feature you scoped in your PRD, which is what you are testing:** B1 One-Click Compliance Checklist. B1 pre-fills route, vehicle and driver and keeps all five required checks mandatory.

## Define your experiment parameters
- **Feature under test (from your Module 4 PRD):** B1 One-Click Compliance Checklist only. B6 and B11 are not in the test, so they cannot confound it.
- **Persona (your Module 2 persona):** Dispatchers and fleet coordinators at delivery fleets who reassign routes and confirm delivery status by phone and WhatsApp.
- **Expected outcome: the behavior change you expect, from your Module 3 hypothesis:** Coordinators finish compliance in the checklist instead of retyping route, vehicle and driver from other screens. In the pilot, compliance task time falls from 14.6 min to 5 min or less (hypothesis). If B1 works, that is the first step toward the 31 to 20 min cut in daily time lost.
- **Primary success metric: the one number that defines success:** Compliance task time per coordinator, the pilot read-out of the Module 3 primary metric (daily time lost, 31 to 20 min or less): 14.6 min today, target 5 min or less. Daily time lost (31 to 20 min or less) is read at week 12 as a longer-term outcome, because a 4-week pilot cannot prove it.
- **Baseline rate: today's rate of your primary metric:** 14.6 min per compliance task (benchmark 3.0 min) and 31 min per coordinator per day lost to workarounds, both from the Module 3 snapshots. Compliance tasks per coordinator per day are not known and are captured in the baseline weeks.
- **Guardrail metric and boundary: what must not break, and how far it can move before you investigate:**
  - Manager Reporting CSAT: floor 4.2 (baseline 4.5).
  - Coordinator Core Dispatch CSAT: baseline 4.1. Tolerance: investigate at 4.05, floor 4.0. The current floor of 4.1 equals the baseline and leaves no room for noise (agreed by the author, to be validated in the baseline week).
  - Required compliance checks: completeness stays at 100%.
- **Minimum Detectable Effect (MDE): the smallest improvement worth shipping:** A cut of 35% in daily time lost (11 min, 31 to 20) and a cut of 9.6 min in compliance task time (14.6 to 5.0). A cut under 15% (4.65 min per day) is below the pivot line.
- **Sample size per arm (sample-size calculation):** With 5% significance, 80% power and a standard deviation of 12 min per day (agreed by the author, to be validated in the baseline week; there is no variance data), detecting an 11 min cut needs about 20 coordinators per arm in a two-sample design, or about 12 pairs in a paired before-and-after design. For compliance task time, an assumed standard deviation of 8 min needs about 12 per arm, or 8 pairs, to detect 9.6 min. The pilot plans 6 to 8 coordinators across 3 accounts. With 7 per arm the smallest detectable cut in daily time lost is about 19.6 min (two-sample) or 15.3 min (paired). The pilot is therefore directional and not a powered test. Tasks cluster within coordinators and accounts, which lowers precision further.
- **Traffic split and test duration:** Weeks 1 to 2: build and baseline. Weeks 3 to 6: B1-only pilot at 3 accounts, including the at-risk major account, with 6 to 8 coordinators. Accounts not yet released are the comparison group. End of week 6: go/no-go as an exploratory readout. Weeks 7 to 8: staged release. Weeks 9 to 12: post-launch tracking. Week 12: descriptive review. Dates are placeholders until the pilot start is agreed.
- **Significance threshold:** 5%, two-sided, 80% power. With this sample the week-6 readout is exploratory: it reports the size of the change and its direction, and does not claim significance.

## Define your control and variant
- **Control (A): the current experience:** Coordinators complete compliance the current way, looking up route, vehicle and driver in other screens and retyping them. Comparison group: coordinators at accounts that have not been released yet, measured in the same weeks.
- **Variant (B): your single change:** B1 One-Click Compliance Checklist: route, vehicle and driver pre-filled, five required checks that are never auto-ticked, and Confirm enabled only when all five are ticked.
- **Isolation check: everything identical between the arms:** Same compliance rules, same required checks, same release of RouteLogic otherwise. B6 and B11 are not released during the pilot. Weak-signal handling is the same for both groups. Threats to validity:
  - Hawthorne effect: coordinators work differently when observed.
  - Novelty: a new screen is faster at first.
  - Account selection: the at-risk account may differ from the others.
  - Spillover between coordinators who share a depot.
  - Seasonality in route volume.
  - Self-report bias in the time diary.
  - Uneven adoption between coordinators.
  - Clustering of tasks within coordinators and accounts.

## Formalize your hypothesis & shipping criteria
- **Your hypothesis:** If coordinators use B1 for compliance, compliance task time falls from 14.6 min to 5 min or less in the 4-week pilot, and over 12 weeks daily time lost falls from 31 to 20 min or less, with Reporting and Core Dispatch CSAT holding (hypothesis).
- **Your shipping criteria:**

| Decision | Trigger (all hypotheses) |
|---|---|
| Ship | Daily time lost down 35% or more (11 min or more) and the guardrails hold. |
| Iterate | Daily time lost down 15% to 35%, with compliance task time at about 5 min or less. This is the most likely outcome in the launch plan. |
| Investigate | Compliance task time improves but daily time lost moves less than 15%, or results diverge by account or by adoption. |
| Kill or pause | No mechanism and no metric movement by week 12, or a guardrail breach that persists after one fix cycle. |

- **Hardest parameter to define, and did it change your hypothesis?:** The MDE and the sample size, because baseline variance is unknown. It changed the hypothesis: the 4-week pilot can read compliance task time, not the 12-week daily time lost metric, so the plan now tests the first and tracks the second.

## Evidence so far
- Pilot: not run. No pilot data exists.
- Desk validation (analytical estimate, not an A/B test): about 46 s for an assumed manual flow against about 20 s for the prototype flow, with about 52 keystrokes and 6 screen switches against 0 and 0. It does not validate 14.6 to 5 min. See [desk-validation.md](desk-validation.md).
- Open question for the pilot: how often weak signal blocks in-app confirmation (assumption, no data).
