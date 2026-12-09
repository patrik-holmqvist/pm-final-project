# Hypothesis & Success Metrics (Module 3)

Evidence status: the 8-15 min reassignment lag, 20-60 min stale status and the UXR/BUG IDs come from `02-discovery/ai-synthesis.md`, which is AI-generated. They are **unverified** (IDs cannot be checked in this repo) and should be validated with coordinators in the pilot.

## Your hypothesis statement

Based on coordinators losing 31 min/day to workarounds (up from about 9) and compliance taking 14.6 min against a 3.0 min benchmark, plus dispatcher reports of 8-15 min reassignment lags and 20-60 min stale status (both unverified), I believe removing the admin work around dispatch, starting with a one-click compliance checklist (B1), for dispatchers and fleet coordinators will move them off phone and WhatsApp, as measured by a 35% cut (31 to 20 min or less) in daily time lost. I will protect manager Reporting CSAT (floor 4.2) and Core Dispatch CSAT (4.1) and make a go/no-go decision after a 4-week pilot and a 12-week review.

Key learning: my Module 1 hook bet on dispatch speed and trust, but the data showed coordinators are happiest with core dispatch and the real leak is the admin work around it, so my bet widened to total time lost to workarounds.

The chain: B1 One-Click Compliance Checklist, then compliance task time (14.6 min to 5 min or less), then daily time lost (31 min to 20 min or less). The first link can be read in a 4-week pilot. The second is read at week 12 and is a hypothesis.

**At a glance**
- **Primary metric:** daily time lost to workarounds, 31 → 20 min or less (hypothesis); see [Primary success metric](#primary-success-metric).
- **Guardrails:** Reporting CSAT ≥ 4.2; Core Dispatch CSAT baseline 4.1, floor 4.0 (agreed by the author, to be validated in the baseline week).
- **Decision window:** 4-week pilot, go/no-go at the end of week 6, review at week 12.

**How we measure it** (all proposed, hypothesis)
- **Method:** time-and-motion study or short self-reported time diary with 6-8 pilot coordinators, compared with a comparison group at accounts not yet released.
- **Proxy:** calls or WhatsApp messages per route change.
- **Cadence:** baseline before the pilot, then weekly; review at week 6 and week 12.

## Primary success metric

**Metric:** Average daily time lost to manual workarounds per coordinator. Baseline 31 min/day (up from about 9); target 20 min or less, a 35% cut (hypothesis).

**Definition:** Minutes per coordinator per day spent on calls, messages (WhatsApp/SMS) or manual re-entry to confirm routes, reassignments or delivery status outside RouteLogic.

**Why it's the right primary metric**
- It measures the behaviour we want to change (leaving the product to phone or WhatsApp), not activity inside it.
- It covers all three leaks (dispatch lag, compliance, handoff), matching the widened bet.
- It is a leading indicator that should move within weeks, while NPS (+18 to −12) and churn (4 of 5 accounts cite complexity) lag.
- It ties to the crisis: time lost rose from about 9 to 31 min as NPS fell.

**Supporting evidence**
- 31 min/day now vs about 9 two years ago; NPS +18 to −12; 4 of 5 accounts vs 1 of 8 citing complexity (Module 3 snapshots).
- 8-15 min reassignment lag and 20-60 min stale status (`02-discovery/ai-synthesis.md`; UXR-02, UXR-09; BUG-2044, BUG-2072).
- Route assignment 8.2 vs 4.0 min, Compliance 14.6 vs 3.0 min, Handoff 11.3 vs 4.5 min (workflow snapshot).

**Supporting signals (not primary)**
- % of route reassignments confirmed in-app without a call or WhatsApp (product data; baseline to capture).
- Route-assignment time: 8.2 vs 4.0 min benchmark (the earlier "pilot +34% speed" claim was removed: no source in this repo).
- Workflow completion: 31% reach handoff and 18% file the daily report today (both **unverified**: quoted from the snapshot, not checkable in this repo; the 48% step before handoff is also unverified).

**Why the target is 20 min (hypothesis):** it is the midpoint between today's 31 min and the earlier level of about 9 min (agreed by the author, to be validated in the baseline week).

**Where the 31 minutes go (hypothesis):** the repo has no breakdown yet. The baseline-week diary splits it into calls and messages, manual re-entry, compliance, handoff and report admin, and an unknown remainder.

**Pilot cohort (hypothesis):** 6 to 8 coordinators at the 3 pilot accounts, including the at-risk major account. Comparison group: coordinators at accounts that have not been released yet, measured in the same weeks. Baseline is captured in weeks 1 to 2, before the pilot.

**Guardrails:** Manager Reporting CSAT ≥ 4.2 (baseline 4.5). Coordinator Core Dispatch CSAT: baseline 4.1, investigate point 4.05 and floor 4.0, because a floor equal to the baseline leaves no room for noise (agreed by the author, to be validated in the baseline week).

## Evidence and assumptions

| Figure | Source | Type |
|---|---|---|
| 8-15 min reassignment lag; 20-60 min stale status | AI-generated `02-discovery/ai-synthesis.md` (Platform Sync) | Unverified (AI-generated) |
| UXR-02, UXR-09; BUG-2044, BUG-2072 | Citations copied from the AI-generated `ai-synthesis.md`; not verifiable in this repo | Unverified |
| 31 min/day lost (up from about 9); NPS +18 to −12; 4 of 5 accounts cite complexity (vs 1 of 8) | Module 3 snapshots, quoted in this file | Evidence |
| Route assignment 8.2 vs 4.0 min | Module 3 snapshot, quoted in this file | Evidence |
| Handoff 31%, daily report 18% (48% → 31% step) | Snapshot figures, not verifiable in this repo | Unverified |
| Compliance 14.6 vs 3.0 min, Handoff 11.3 vs 4.5 min | Module 3 snapshots, quoted in this file | Evidence |
| CSAT: Reporting 4.5, Core Dispatch 4.1 (coordinators) / 4.3 (drivers), Compliance 3.9; Financial Suite 86% | Module 3 snapshots, quoted in this file | Evidence |
| Target 20 min or less (35% cut); floors 4.2 / 4.0 (Core Dispatch baseline 4.1); investigate under ~15%; 4-week pilot, week-6 readout, week-12 review | Agreed by the author, to be validated in the baseline week | Hypothesis |
| Pilot cohort with a comparison group at accounts not yet released; in-app reassignment confirmation rate (baseline to capture) | Agreed by the author, to be validated in the baseline week | Hypothesis |
| Weak or no signal in the field may block in-app confirmation and push coordinators back to calls/WhatsApp; no data on how often (prototype simulates it; validate in the pilot) | Assumption, no repo evidence | Hypothesis |
| Measurement: time study or diary (6-8 pilot coordinators vs comparison group); calls/WhatsApp per route change; weekly cadence | Agreed by the author, to be validated in the baseline week | Hypothesis |

**Data notes**
- Funnel wording: the snapshot line "69% abandon after route assignment" conflicts with its own funnel. I use the step figures only: 71% reach route assignment (29% lost before it) and 31% reach handoff (69% lost by handoff, not after assignment). Both are unverified.
- The NPS was printed as "-12" in the snapshot; I read it as −12 because the drop is stated as 30 points.

## Pre-work · Hypothesis check
- **Role: who you are solving for (from Module 2):** Dispatchers and fleet coordinators at delivery fleets. They reassign routes and monitor live delivery status all day, relying on drivers' real-time updates.
- **Goal: what this user is ultimately trying to achieve:** Keep every delivery on time by redirecting drivers quickly and trusting the dashboard, without calling or messaging drivers to confirm.
- **Friction / moment of misery: the specific pain blocking their goal:** Reassignments take 8-15 min to reach the driver with no push notification, and completed stops stay "in progress" for 20-60 min, so she can't trust the dashboard (UXR-02, UXR-09; BUG-2044, BUG-2072).
- **Current workaround: the external tool or manual process they rely on (Module 2):** Phone calls and WhatsApp messages to drivers to confirm new routes and delivery status; drivers also text completions instead of marking stops in the app (source: Executive Summary, Platform Sync; no spreadsheet is mentioned).
- **Problem hook: your one-sentence framing of the business crisis (Module 1):** Help fleets deliver faster, or risk losing them to tools that do.
- **Value proposition: the outcome your initiative promised to deliver (Module 1):** For dispatchers and fleet coordinators, Velocity makes it quicker and easier to keep deliveries moving. Specialists keep their advanced tools, and launching now matters because frontline use is falling and a major customer is testing a competitor.

## Read your data snapshots
- **Funnel data: does it confirm your Module 2 friction point?:**
  - Aligns: only 71% reach route assignment, 31% reach handoff and 18% file the daily report (31% and 18% unverified), so much of the work is finished outside RouteLogic, matching the phone/WhatsApp workaround.
  - Diverges: the funnel has no call or WhatsApp step, so it cannot confirm the reassignment lag directly; the biggest time gaps are Compliance (14.6 vs 3.0 min) and Handoff (11.3 vs 4.5 min).
  - **Verdict:** Nuance. Supports the workaround story; the admin steps are the larger leak.
- **Retention patterns: do they match the workaround your persona used?:**
  - The repo has no retention or Month 0→1 data for RouteLogic, so I cannot check onboarding drop-off.
  - The closest signals are the crisis indicators: coordinator NPS +18 to −12, 4 of 5 accounts citing complexity (vs 1 of 8), and a major customer testing a competitor.
  - **Verdict:** Not testable with this data. Capture retention and baseline usage in the pilot.
- **LTV gap and content mix: do they confirm the moment of misery your persona described?:**
  - The repo has no LTV or content-mix data for RouteLogic. The closest equivalent is CSAT by role and feature.
  - My persona is coordinators: Core Dispatch is their strongest score (4.1), while frustration sits around it (Compliance 2.2, Reporting 1.3, Scheduling 2.6), which fits the finding that the admin work around dispatch is the pain.
  - **Verdict:** Nuance. Supports the time-lost framing; no revenue or LTV link can be shown.
- **Tool adoption: does low adoption confirm your persona is burdened by tools they do not use?:**
  - Coordinators concentrate on Live Dispatch Board (91%), Route Optimizer (85%) and Compliance Checklist (77%); the rest sits below 45% (Scheduling 42%, AI ETAs 23%).
  - My friction (reassignment lag, stale status) lives in the heavily used dispatch tools, so scheduling's 42% doesn't match it; the damage is trust, not discoverability.
  - Low adoption alone doesn't prove clutter slows them down; that needs research.
  - **Verdict:** Nuance. Supports focusing on the dispatch board, not the scheduling angle.
- **Workflow data: does it match the manual process you documented in Module 2?:**
  - Work is finished outside RouteLogic: only 71% reach route assignment and 18% file the daily report (18% unverified); route assignment takes 8.2 min vs a 4.0 benchmark.
  - The biggest gaps are around dispatch: Compliance 14.6 vs 3.0 min, Handoff 11.3 vs 4.5 min, Daily Report 9.7 vs 3.0 min.
  - The funnel has no step for calls or WhatsApp, so it can't confirm the lag directly.
  - **Verdict:** Nuance. Dispatch trust is real, but the biggest leak is admin steps (Compliance, Handoff).
- **CSAT heatmap: which cell maps most directly to your persona's friction?:**
  - Coordinators × Core Dispatch (4.1) is the closest cell, and it is their strongest score; frustration sits around dispatch (Compliance 2.2, Reporting 1.3, Scheduling 2.6).
  - Urgency is confirmed: coordinator NPS +18 to −12, daily time lost about 9 to 31 min, and 4 of 5 accounts citing complexity as a churn reason (vs 1 of 8).
  - **Verdict:** Crisis confirmed; persona and workaround only partly. The hypothesis is anchored on complexity and time lost. The admin steps (compliance first) are the first lever; dispatch lag is second and pending verification with coordinators.

## Step 3 · Craft your hypothesis
- **Qualitative evidence (Module 2): the specific friction for your persona:** Reassignments take 8-15 min to reach drivers and stale status lasts 20-60 min (UXR-02, UXR-09; BUG-2044, BUG-2072).
- **Quantitative evidence (Module 3): the metric or data point that confirms the pain, with the number:** Coordinators lose 31 min/day to manual workarounds (up from about 9); NPS fell from +18 to −12.
- **Persona: role, goal and the friction you confirmed:** Dispatchers and fleet coordinators; goal is keeping deliveries moving without calling drivers. Confirmed friction is the time lost around dispatch (31 min/day; route assignment 8.2 vs 4.0 min).
- **Problem you are solving: one sentence on the friction this initiative removes:** Coordinators lose about 31 minutes a day to slow, hard-to-trust everyday work, so they fall back on phone calls and WhatsApp.
- **Strategic outcome: the behavior change you expect, and how it maps to retention, revenue or churn:** Coordinators do everyday dispatch work inside RouteLogic instead of phoning or WhatsApping drivers. This attacks the complexity churn reason (4 of 5 accounts) and helps keep the major customer who is testing a competitor.
- **Primary success metric: the leading indicator that tells you the gap is closing:** See the Primary success metric section above.
- **Guardrail metric: the metric that must not drop:** Manager Reporting CSAT at 4.2 or above (baseline 4.5). Coordinator Core Dispatch CSAT: baseline 4.1, investigate at 4.05, floor 4.0 (proposed tolerance).
- **Decision window: how much time or data before you scale, pivot or kill:** A 4-week B1 pilot (weeks 3 to 6) with a go/no-go at the end of week 6, then a descriptive review at week 12. Ship at a 35% cut or more with the guardrails holding; iterate at 15% to 35%; investigate under 15%; kill or pause if nothing moves by week 12. All targets and thresholds are hypotheses.
- **Your full hypothesis sentence: name the metric, the persona and the outcome:** Based on coordinators losing 31 min/day to workarounds (up from about 9) and compliance taking 14.6 min against a 3.0 min benchmark, plus dispatcher reports of 8-15 min reassignment lags and 20-60 min stale status (both unverified), I believe removing the admin work around dispatch, starting with a one-click compliance checklist (B1), for dispatchers and fleet coordinators will move them off phone and WhatsApp, as measured by a 35% cut (31 to 20 min or less) in daily time lost. I will protect manager Reporting CSAT (floor 4.2) and Core Dispatch CSAT (4.1) and make a go/no-go decision after a 4-week pilot and a 12-week review.
